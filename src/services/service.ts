class CV {
  private _status: any = {};
  private worker: Worker;

  _dispatch(event: any) {
    const { msg } = event;
    this._status[msg] = ['loading'];
    this.worker.postMessage(event);
    return new Promise((res, rej) => {
      let interval = setInterval(() => {
        const status = this._status[msg];
        if (status[0] === 'done') {
          res(status[1]);
          clearInterval(interval);
        } else if (status[0] === 'error') {
          rej(status[1]);
          clearInterval(interval);
        } else if (status[0] !== 'loading') {
          delete this._status[msg];
          clearInterval(interval);
        }
      }, 50);
    });
  }

  load() {
    this._status = {};
    this.worker = new Worker('/js/worker.js'); 
    this.worker.onmessage = (e) => (this._status[e.data.msg] = ['done', e]);
    this.worker.onerror = (e) => {
      console.error('Worker error:', e);
    };
    return this._dispatch({ msg: 'load' });
  }

  imageProcessing(payload: ImageData) {
    return this._dispatch({ msg: 'imageProcessing', payload });
  }

  predict(payload: ImageData) {
    return this._dispatch({ msg: 'predict', payload });
  }
}

export default new CV();