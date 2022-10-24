import CSVStore from '../store/csv';
import ScheduleStore from '../store/schedule';
import { turnNestedArrayToSingleArray } from '../utils/arrayExtension';

import deepCopy from '../utils/deepCopy';

function getLevelByTotalExp(totalExp: number) {
    for(let i in CSVStore.paramGrow) {
        if(totalExp >= CSVStore.paramGrow[i].totalExp && totalExp < CSVStore.paramGrow[i].totalExp + CSVStore.paramGrow[i].toNextExp) {
            return CSVStore.paramGrow[i].level;
        }
    }
}

function getTotalExpByLevel(level: number) {
    for(let i in CSVStore.paramGrow) {
        if(level == CSVStore.paramGrow[i].level) {
            return CSVStore.paramGrow[i].totalExp;
        }
    }
}

function getExpByTotalExp(totalExp: number) {
    return totalExp - getTotalExpByLevel(getLevelByTotalExp(totalExp));
}

function getToNextExpByTotalExp(totalExp: number) {
    for(let i in CSVStore.paramGrow) {
        if(getLevelByTotalExp(totalExp) == CSVStore.paramGrow[i].level) {
            return CSVStore.paramGrow[i].toNextExp;
        }
    }
}

function getLogRewardByTotalExp(totalExp: number) {
    for(let i in CSVStore.paramGrow) {
        if(getLevelByTotalExp(totalExp) == CSVStore.paramGrow[i].level) {
            return CSVStore.paramGrow[i].logReward;
        }
    }
}

function getJobQuestListByJobID(jobID: number) {
    let jobQuestList = [];
    // 数组第一个数据为职业任务等级，第二个数据为是否需要交纳任何道具
    const jobQuestReference = [
        [1, true], [5, true], [10, true],
        [15, true], [20, true], [25, true],
        [30, true], [35, true], [40, true],
        [45, true], [50, true], [50, false],
        [53, true], [55, true], [58, true],
        [60, true], [60, false]
    ]
    for(let i in jobQuestReference) {
        for(let j in CSVStore.quest) {
            if(jobID == CSVStore.quest[j].jobID && jobQuestReference[i][0] == CSVStore.quest[j].level && (jobQuestReference[i][1] == Boolean(CSVStore.quest[j].itemID1))) {
                jobQuestList.push(CSVStore.quest[j]);
                break;
            }
        }
    }
    return jobQuestList;
}

function getRecommendedLeve(mode: number, jobID: number, inCityOnly: boolean, currentTotalExp: number, targetTotalExp: number, highQualityModifier: number, buffModifier: number) {
    const level = getLevelByTotalExp(currentTotalExp);

    // 创建一个CSVStore.leve的副本用于临时添加信息
    let leveCSV: any = deepCopy(CSVStore.leve);

    // 创建一个容器存放候选理符任务
    let leveObject: any = undefined;

    // 向CSVStore.leve的副本leveCSV添加实际可重复交纳次数的信息
    for(let i in leveCSV) {
        // 变量levelAfterCrossBorder存放完成当前理符任务的全部次数后是否会达到80级
        const levelAfterCrossBorder: boolean = getLevelByTotalExp(currentTotalExp + leveCSV[i].exp * (1 + leveCSV[i].repeatLimit) * highQualityModifier * (level < 80 ? buffModifier : 1)) >= 80;
        // 计算有效重复交纳次数
        if(leveCSV[i].level < 80 && levelAfterCrossBorder) {
            for(let j = 0; j < leveCSV[i].repeatLimit + 1; j++) {
                if(getLevelByTotalExp(currentTotalExp + leveCSV[i].exp * (1 + j) * highQualityModifier * (level < 80 ? buffModifier : 1)) >= 80) {
                    leveCSV[i].repeatValid = j;
                    break;
                }
            }
        } else {
            leveCSV[i].repeatValid = leveCSV[i].repeatLimit;
        }

        // 变量levelAfterReachTarget存放完成当前理符任务的全部实际可重复次数后是否会达到目标等级
        const levelAfterReachTarget: boolean = currentTotalExp + leveCSV[i].exp * (1 + leveCSV[i].repeatValid) * highQualityModifier * (level < 80 ? buffModifier : 1) >= targetTotalExp;
        // 计算实际需要的有效重复交纳次数
        if(levelAfterReachTarget) {
            for(let j = 0; j < leveCSV[i].repeatValid + 1; j++) {
                if(currentTotalExp + leveCSV[i].exp * (1 + j) * highQualityModifier * (level < 80 ? buffModifier : 1) >= targetTotalExp) {
                    leveCSV[i].isFinal = true;
                    leveCSV[i].repeatTimes = j;
                    break;
                }
            }
        } else {
            leveCSV[i].isFinal = false;
            leveCSV[i].repeatTimes = leveCSV[i].repeatValid;
        }
    }

    // 搜索当前最佳理符任务
    for(let i in leveCSV) {
        // 当前理符任务不属于当前职业
        if(jobID != leveCSV[i].jobID) continue;
        // 当前理符任务不在城内（城内交接选项启用的情况下）
        if(inCityOnly && (!leveCSV[i].issuerInCity || !leveCSV[i].receiverInCity)) continue;
        // 当前理符任务等级太高
        if(level < leveCSV[i].level) continue;
        // 当前理符任务发生经验限制
        if(level >= 80 && leveCSV[i].level < 80) continue;
        // 首个理符任务候选不需要进行以下条件的筛选
        if(leveObject != undefined) {
            // 情况1：候选理符任务和当前理符任务都不是最终理符任务
            if(!leveObject.isFinal && !leveCSV[i].isFinal) {
                // 在不同模式下使用不同条件
                if(mode == 1 || (mode == 2 && level < 50)) {
                    // 当前理符任务经验奖励太低
                    if(leveObject.exp * (1 + leveObject.repeatValid) >= leveCSV[i].exp * (1 + leveCSV[i].repeatValid)) continue;
                } else if(mode == 2) {
                    // 当前理符任务性价比太低
                    if(leveObject.costPerformance > leveCSV[i].costPerformance && level >= 50) continue;
                }
            // 情况2：候选理符任务和当前理符任务都可以是最终理符任务
            } else if(leveObject.isFinal && leveCSV[i].isFinal) {
                // 当前理符任务实际需要重复交纳次数太多
                if(leveObject.repeatTimes < leveCSV[i].repeatTimes) {
                    continue;
                // 当前理符任务实际需要重复交纳次数与候选理符任务相等
                } else if(leveObject.repeatTimes == leveCSV[i].repeatTimes) {
                    // 当前理符任务实际可获得经验太少
                    if(leveObject.exp * (1 + leveObject.repeatTimes) >= leveCSV[i].exp * (1 + leveCSV[i].repeatTimes)) continue;
                }
            // 情况3：只有候选理符任务可以是最终理符任务
            } else if(leveObject.isFinal && !leveCSV[i].isFinal) {
                continue;
            }
            // 此处无需判断!leveObject.isFinal && leveCSV[i].isFinal情况，因为在该情况下，leveCSV[i]必定比leveObject更优解，直接通过筛选
        }
        
        // 通过所有条件筛选，将当前理符任务作为候选
        leveObject = deepCopy(leveCSV[i]);
    }

    return leveObject;
}

export default function getQuestList(mode: number, jobID: number, currentLevel: number, currentExp: number, targetLevel: number, targetExp: number, logTimesProgress: number, logTypesProgress: number, logTypesCompletion: any, highQuality: boolean, buff: boolean, inCityOnly: boolean, mixWithJobQuest: boolean, jobQuestCompletion: number) {
    let questList: any = [];

    let currentTotalExp = getTotalExpByLevel(currentLevel) + currentExp;

    const targetTotalExp = getTotalExpByLevel(targetLevel) + targetExp;

    let totalGilGains = 0;
    let totalExpGains = 0;
    let totalAllowance = 0;

    const highQualityModifier = highQuality ? 2 : 1;
    const buffModifier = buff ? 2 : 1;

    let jobQuestList = deepCopy(getJobQuestListByJobID(jobID));

    // let questList: any = [];

    // const jobID = ScheduleStore.jobID;

    // let currentLevel = ScheduleStore.currentLevel;
    // let currentExp = ScheduleStore.currentExp;
    // let currentTotalExp = getTotalExpByLevel(currentLevel) + currentExp;

    // const targetLevel = ScheduleStore.targetLevel;
    // const targetExp = ScheduleStore.targetExp;
    // const targetTotalExp = getTotalExpByLevel(targetLevel) + targetExp;

    // let totalGilGains = 0;
    // let totalExpGains = 0;
    // let totalAllowance = 0;

    // let logTimesProgress = ScheduleStore.challengeLogTimesProgress;
    // let logTypesProgress = ScheduleStore.challengeLogTypesProgress;
    // let logTypesCompletion = deepCopy(ScheduleStore.challengeLogTypesCompletion);

    // const highQuality = ScheduleStore.highQuality;
    // const highQualityModifier = highQuality ? 2 : 1;
    // const buff = ScheduleStore.buff;
    // const buffModifier = buff ? 2 : 1;

    // const inCityOnly = ScheduleStore.inCityOnly;
    // const mixWithJobQuest = ScheduleStore.mixWithJobQuest;

    // let jobQuestCompletion = ScheduleStore.jobQuestCompletion;
    // let jobQuestList = deepCopy(getJobQuestListByJobID(jobID));

    while(currentTotalExp < targetTotalExp) {
        // 混合模式下，职业任务优先于任何理符任务
        if(mixWithJobQuest && jobQuestCompletion <= jobQuestList.length - 1 && currentLevel >= jobQuestList[jobQuestCompletion].level) {
            totalGilGains += jobQuestList[jobQuestCompletion].gil;
            totalExpGains += jobQuestList[jobQuestCompletion].exp * (currentLevel < 80 ? buffModifier : 1);
            jobQuestList[jobQuestCompletion].afterTotalExp = currentTotalExp + jobQuestList[jobQuestCompletion].exp * (currentLevel < 80 ? buffModifier : 1);
            jobQuestList[jobQuestCompletion].afterTotalExpText = `${getLevelByTotalExp(jobQuestList[jobQuestCompletion].afterTotalExp)}级 ( ${getExpByTotalExp(jobQuestList[jobQuestCompletion].afterTotalExp).toLocaleString()} / ${getToNextExpByTotalExp(jobQuestList[jobQuestCompletion].afterTotalExp).toLocaleString()} )`;
            questList.push(jobQuestList[jobQuestCompletion]);
            currentTotalExp += jobQuestList[jobQuestCompletion].exp * (currentLevel < 80 ? buffModifier : 1);
            currentLevel = getLevelByTotalExp(currentTotalExp);
            currentExp = getExpByTotalExp(currentTotalExp);
            jobQuestCompletion++;
            continue;
        } else {
            let leveObject = getRecommendedLeve(mode, jobID, inCityOnly, currentTotalExp, targetTotalExp, highQualityModifier, buffModifier);
            // 计算交完当前理符任务之后的当前总经验值
            // 并将多个连续出现的相同理符任务整合为一个
            if(questList.length != 0 && questList[questList.length - 1].id == leveObject.id) {
                questList[questList.length - 1].afterTotalExp += leveObject.exp * (1 + leveObject.repeatTimes) * highQualityModifier * (currentLevel < 80 ? buffModifier : 1);
                questList[questList.length - 1].afterTotalExpText = `${getLevelByTotalExp(questList[questList.length - 1].afterTotalExp)}级 ( ${getExpByTotalExp(questList[questList.length - 1].afterTotalExp).toLocaleString()} / ${getToNextExpByTotalExp(questList[questList.length - 1].afterTotalExp).toLocaleString()} )`;
                questList[questList.length - 1].repeatTimes += leveObject.repeatTimes + 1;
                questList[questList.length - 1].totalAllowance++;
            } else {
                leveObject.itemHQ = highQuality;
                leveObject.afterTotalExp = currentTotalExp + leveObject.exp * (1 + leveObject.repeatTimes) * highQualityModifier * (currentLevel < 80 ? buffModifier : 1);
                leveObject.afterTotalExpText = `${getLevelByTotalExp(leveObject.afterTotalExp)}级 ( ${getExpByTotalExp(leveObject.afterTotalExp).toLocaleString()} / ${getToNextExpByTotalExp(leveObject.afterTotalExp).toLocaleString()} )`;
                leveObject.totalAllowance = 1;
                questList.push(leveObject);
            }
            // 更新当前数据
            totalGilGains += leveObject.gil * (1 + leveObject.repeatTimes) * highQualityModifier;
            totalExpGains += leveObject.exp * (1 + leveObject.repeatTimes) * highQualityModifier * (currentLevel < 80 ? buffModifier : 1);
            currentTotalExp += leveObject.exp * (1 + leveObject.repeatTimes) * highQualityModifier * (currentLevel < 80 ? buffModifier : 1);
            currentLevel = getLevelByTotalExp(currentTotalExp);
            currentExp = getExpByTotalExp(currentTotalExp);
            totalAllowance++;
            // 更新完当前数据后，再继续判断挑战笔记
            // 理符任务类型称霸
            if(!logTypesCompletion.includes(leveObject.vfx)) {
                logTypesCompletion.push(leveObject.vfx);
                logTypesProgress++;
                if(logTypesProgress == 5) {
                    totalGilGains += 1000;
                    totalExpGains += getLogRewardByTotalExp(currentTotalExp) * (currentLevel < 80 ? buffModifier : 1);
                    questList[questList.length - 1].afterTotalExp += getLogRewardByTotalExp(currentTotalExp) * (currentLevel < 80 ? buffModifier : 1);
                    questList[questList.length - 1].afterTotalExpText = `${getLevelByTotalExp(questList[questList.length - 1].afterTotalExp)}级 ( ${getExpByTotalExp(questList[questList.length - 1].afterTotalExp).toLocaleString()} / ${getToNextExpByTotalExp(questList[questList.length - 1].afterTotalExp).toLocaleString()} )`;
                    currentTotalExp += getLogRewardByTotalExp(currentTotalExp) * (currentLevel < 80 ? buffModifier : 1);
                    currentLevel = getLevelByTotalExp(currentTotalExp);
                    currentExp = getExpByTotalExp(currentTotalExp);
                }
            }
            // 挑战理符任务次数
            logTimesProgress++;
            if(logTimesProgress == 20) {
                totalExpGains += getLogRewardByTotalExp(currentTotalExp) * (currentLevel < 80 ? buffModifier : 1);
                questList[questList.length - 1].afterTotalExp += getLogRewardByTotalExp(currentTotalExp) * (currentLevel < 80 ? buffModifier : 1);
                questList[questList.length - 1].afterTotalExpText = `${getLevelByTotalExp(questList[questList.length - 1].afterTotalExp)}级 ( ${getExpByTotalExp(questList[questList.length - 1].afterTotalExp).toLocaleString()} / ${getToNextExpByTotalExp(questList[questList.length - 1].afterTotalExp).toLocaleString()} )`;
                currentTotalExp += getLogRewardByTotalExp(currentTotalExp) * (currentLevel < 80 ? buffModifier : 1);
                currentLevel = getLevelByTotalExp(currentTotalExp);
                currentExp = getExpByTotalExp(currentTotalExp);
            }
        }
    }

    // console.log(`MODE: ${mode}, JOB: ${jobID}\n`, questList);

    return {
        questList: questList,
        allowance: totalAllowance,
        totalGilGains: totalGilGains,
        totalExpGains: totalExpGains,
        actualTotalExp: questList[questList.length - 1].afterTotalExp,
        targetTotalExp: targetTotalExp,
        logTimesProgress: logTimesProgress,
        logTypesProgress: logTypesProgress,
        logTypesCompletion: logTypesCompletion
    };
}

export function getAllJobQuestList() {
    let list: any = [];

    for(let i = 0; i < 8; i++) {
        list.push(getQuestList(1, i + 1, 1, 0, 80, 0, 20, 5, [], true, false, true, false, 0).questList);
        list.push(getQuestList(1, i + 1, 80, 0, 90, 0, 20, 5, [], true, false, true, false, 0).questList);
        list.push(getJobQuestListByJobID(i + 1));
    }

    list = turnNestedArrayToSingleArray(list);

    return list;
}

export function getSingleJobQuestList(jobID: number) {
    let list: any = [];

    list.push(getQuestList(1, jobID, 1, 0, 80, 0, 20, 5, [], true, false, true, false, 0).questList);
    list.push(getQuestList(1, jobID, 80, 0, 90, 0, 20, 5, [], true, false, true, false, 0).questList);
    list.push(getJobQuestListByJobID(jobID));

    list = turnNestedArrayToSingleArray(list);

    return list;
}