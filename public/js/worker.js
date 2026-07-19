function predict({ msg, payload }) {
  const tensor = tf.browser
    .fromPixels(payload)
    .div(tf.scalar(127.5))
    .sub(tf.scalar(1))
    .expandDims();
  
  const prediction = model.predict(tensor);
  const argMaxTensor = prediction.argMax(1);
  const predictedLetter = argMaxTensor.dataSync();
  argMaxTensor.dispose(); 

  postMessage({ msg, payload: predictedLetter });
  
  tensor.dispose();
  prediction.dispose();
}

function imageProcessing({ msg, payload }) {
  try {
    const img = cv.matFromImageData(payload);
    let result = new cv.Mat(); 

    cv.cvtColor(img, result, cv.COLOR_BGR2GRAY);
    cv.adaptiveThreshold(
      result,
      result,
      255,
      cv.ADAPTIVE_THRESH_GAUSSIAN_C,
      cv.THRESH_BINARY,
      21,
      2
    );
    cv.cvtColor(result, result, cv.COLOR_GRAY2RGB);

    const imageDataPayload = imageDataFromMat(result);

    img.delete();
    result.delete();

    postMessage({ msg, payload: imageDataPayload });
  } catch (error) {
    console.warn("OpenCV safely skipped a bad frame:", error);
  }
}

function imageDataFromMat(mat) {
  const img = new cv.Mat();
  const depth = mat.type() % 8;
  const scale =
    depth <= cv.CV_8S ? 1.0 : depth <= cv.CV_32S ? 1.0 / 256.0 : 255.0;
  const shift = depth === cv.CV_8S || depth === cv.CV_16S ? 128.0 : 0.0;
  mat.convertTo(img, cv.CV_8U, scale, shift);

  switch (img.type()) {
    case cv.CV_8UC1:
      cv.cvtColor(img, img, cv.COLOR_GRAY2RGBA);
      break;
    case cv.CV_8UC3:
      cv.cvtColor(img, img, cv.COLOR_RGB2RGBA);
      break;
    case cv.CV_8UC4:
      break;
    default:
      throw new Error(
        'Bad number of channels (Source image must have 1, 3 or 4 channels)'
      );
  }
  const clampedArray = new ImageData(
    new Uint8ClampedArray(img.data),
    img.cols,
    img.rows
  );
  
  img.delete();
  return clampedArray;
}

function waitForScripts(callbackFn, waitTimeMs = 30000, stepTimeMs = 100) {
  if (cv.Mat) callbackFn(true);

  let timeSpentMs = 0;
  const interval = setInterval(() => {
    const limitReached = timeSpentMs > waitTimeMs;
    if (cv.Mat || limitReached) {
      clearInterval(interval);
      return callbackFn(!limitReached);
    } else {
      timeSpentMs += stepTimeMs;
    }
  }, stepTimeMs);
}

onmessage = function (e) {
  switch (e.data.msg) {
    case 'load': {
      self.importScripts('./opencv.js');
      self.importScripts(
        'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@2.6.0/dist/tf.min.js'
      );
      
      // 🛑 CRITICAL FIX: Force the AI to use your CPU instead of the GPU!
      tf.setBackend('cpu'); 

      waitForScripts(async function (success) {
        if (success) {
          self.model = await tf.loadLayersModel(
            '../modelv4alpha3raw_tfjs/model.json'
          );
          postMessage({ msg: e.data.msg });
          console.log(`Backend set to: ${tf.getBackend()}`); // Will print 'cpu' now!
        } else throw new Error('Error on loading OpenCV');
      });
      break;
    }
    case 'imageProcessing':
      return imageProcessing(e.data);
    case 'predict':
      return predict(e.data);
    default:
      break;
  }
};