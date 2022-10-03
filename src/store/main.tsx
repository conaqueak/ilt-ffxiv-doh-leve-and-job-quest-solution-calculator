import { makeAutoObservable } from "mobx";

class Main {
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    boardStatus = 0;

    boardStatusUpdate = (value: number) => {
        this.boardStatus = value;
    }
}

export default new Main();