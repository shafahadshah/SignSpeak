const fs = require('fs');
const model = JSON.parse(fs.readFileSync('c:/Users/B b/Desktop/Deaf/deaf-translator/public/modelv4alpha3raw_tfjs/model.json', 'utf8'));
const layers = model.modelTopology.model_config.config.layers;
console.log("Total layers:", layers.length);
console.log("Input shape:", layers[0].config.batch_input_shape);
const finalLayer = layers[layers.length - 1];
console.log("Final layer config:", JSON.stringify(finalLayer, null, 2));
