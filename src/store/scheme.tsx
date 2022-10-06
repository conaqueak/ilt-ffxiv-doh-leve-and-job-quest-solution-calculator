import { makeAutoObservable } from "mobx";

class Scheme {
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    schemeAllowanceAllowance: number = 0;
    schemeAllowanceUpdate = (value: number) => {
        this.schemeAllowanceAllowance = value;
    }
    schemeAllowanceTotalGilGains: number = 0;
    schemeAllowanceTotalGilGainsUpdate = (value: number) => {
        this.schemeAllowanceTotalGilGains = value;
    }
    schemeAllowanceTotalExpGains: number = 0;
    schemeAllowanceTotalExpGainsUpdate = (value: number) => {
        this.schemeAllowanceTotalExpGains = value;
    }
    schemeAllowanceActualTotalExp: number = 0;
    schemeAllowanceActualTotalExpUpdate = (value: number) => {
        this.schemeAllowanceActualTotalExp = value;
    }
    schemeAllowanceTargetTotalExp: number = 0;
    schemeAllowanceTargetTotalExpUpdate = (value: number) => {
        this.schemeAllowanceTargetTotalExp = value;
    }
    schemeAllowanceDirectMaterialPrice: number = 0;
    schemeAllowanceDirectMaterialPriceUpdate = (value: number) => {
        this.schemeAllowanceDirectMaterialPrice = value;
    }
    schemeAllowanceBasicMaterialPrice: number = 0;
    schemeAllowanceBasicMaterialPriceUpdate = (value: number) => {
        this.schemeAllowanceBasicMaterialPrice = value;
    }
    schemeAllowancePrice: number = 1000000;
    schemeAllowancePriceUpdate = (value: number) => {
        this.schemeAllowancePrice = value;
    }
    schemeAllowanceItemStorage: number = 0;
    schemeAllowanceStorageUpdate = (value: number) => {
        this.schemeAllowanceItemStorage = value;
    }
    schemeAllowanceDuration: number = 0;
    schemeAllowanceDurationUpdate = (value: number) => {
        this.schemeAllowanceDuration = value;
    }
    schemeAllowanceLogTimesProgress: number = 0;
    schemeAllowanceLogTimesProgressUpdate = (value: number) => {
        this.schemeAllowanceLogTimesProgress = value;
    }
    schemeAllowanceLogTypesProgress: number = 0;
    schemeAllowanceLogTypesProgressUpdate = (value: number) => {
        this.schemeAllowanceLogTypesProgress = value;
    }
    schemeAllowanceLogTypesCompletion: any = [];
    schemeAllowanceLogTypesCompletionUpdate = (value: any) => {
        this.schemeAllowanceLogTypesCompletion = value;
    }
    
    schemeCostAllowance: number = 0;
    schemeCostUpdate = (value: number) => {
        this.schemeCostAllowance = value;
    }
    schemeCostTotalGilGains: number = 0;
    schemeCostTotalGilGainsUpdate = (value: number) => {
        this.schemeCostTotalGilGains = value;
    }
    schemeCostTotalExpGains: number = 0;
    schemeCostTotalExpGainsUpdate = (value: number) => {
        this.schemeCostTotalExpGains = value;
    }
    schemeCostActualTotalExp: number = 0;
    schemeCostActualTotalExpUpdate = (value: number) => {
        this.schemeCostActualTotalExp = value;
    }
    schemeCostTargetTotalExp: number = 0;
    schemeCostTargetTotalExpUpdate = (value: number) => {
        this.schemeCostTargetTotalExp = value;
    }
    schemeCostDirectMaterialPrice: number = 0;
    schemeCostDirectMaterialPriceUpdate = (value: number) => {
        this.schemeCostDirectMaterialPrice = value;
    }
    schemeCostBasicMaterialPrice: number = 0;
    schemeCostBasicMaterialPriceUpdate = (value: number) => {
        this.schemeCostBasicMaterialPrice = value;
    }
    schemeCostPrice: number = 1000000;
    schemeCostPriceUpdate = (value: number) => {
        this.schemeCostPrice = value;
    }
    schemeCostItemStorage: number = 0;
    schemeCostStorageUpdate = (value: number) => {
        this.schemeCostItemStorage = value;
    }
    schemeCostDuration: number = 0;
    schemeCostDurationUpdate = (value: number) => {
        this.schemeCostDuration = value;
    }
    schemeCostLogTimesProgress: number = 0;
    schemeCostLogTimesProgressUpdate = (value: number) => {
        this.schemeCostLogTimesProgress = value;
    }
    schemeCostLogTypesProgress: number = 0;
    schemeCostLogTypesProgressUpdate = (value: number) => {
        this.schemeCostLogTypesProgress = value;
    }
    schemeCostLogTypesCompletion: any = [];
    schemeCostLogTypesCompletionUpdate = (value: any) => {
        this.schemeCostLogTypesCompletion = value;
    }
}

export default new Scheme();