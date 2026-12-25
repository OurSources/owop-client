'use strict';

export class Bucket {
	constructor(rate, time) {
		this.lastCheck = Date.now();
		this.allowance = rate;
		this.rate = rate;
		this.time = time;
		this.infinite = false;
	}
	
	canSpend(count) {
		if (this.infinite) {
			return true;
		}
		if (this.time <= 0) {
			this.allowance = this.rate;
			this.lastCheck = Date.now();
		} else {
			this.allowance += (Date.now() - this.lastCheck) / 1000 * (this.rate / this.time);
			this.lastCheck = Date.now();
			if (this.allowance > this.rate) {
				this.allowance = this.rate;
			}
		}
		if (this.allowance < count) {
			return false;
		}
		this.allowance -= count;
		return true;
	}

	update(){
		if(this.infinite) return this.allowance = Infinity;
		if (this.time <= 0) {
			this.allowance = this.rate;
			this.lastCheck = Date.now();
			return;
		}
		this.allowance +=(Date.now()-this.lastCheck)/1000*(this.rate/this.time);
		this.lastCheck = Date.now();
		if(this.allowance>this.rate) this.allowance=this.rate;
	}
}
