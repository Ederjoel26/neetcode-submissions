class DynamicArray {
    _capacity;
    _array;

    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity) {
      this._capacity = capacity;
      this._array = new Array();
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i) {
      return this._array[i];
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i, n) {
      this._array[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n) {
        if (this.getSize() === this.getCapacity()) {
            this.resize();
        }
        this._array.push(n);
    }

    /**
     * @returns {number}
     */
    popback() {
      const number = this._array[this._array.length - 1];
      this._array.pop();
      return number;
    }

    /**
     * @returns {void}
     */
    resize() {
        this._capacity *= 2;
    }

    /**
     * @returns {number}
     */
    getSize() {
      return this._array.length;
    }

    /**
     * @returns {number}
     */
    getCapacity() {
      return this._capacity;
    }
}