import * as React from 'react';
import { observer } from 'mobx-react';

import MainStore from '../../store/main';
import ScheduleStore from '../../store/schedule';
import SchemeStore from '../../store/scheme';

import HighQuality from './body/highQuality';
import Buff from './body/buff';

import getQuestList from '../../ts/getQuestList';

export default observer(class Body extends React.Component {
    render() {
        return (
            <div className="information">
                <div className="job">
                    <img className="icon_square" src={`http://oss.coinaqrs.com/ffxivasset/${ScheduleStore.jobIcon}_hr1.png`} />
                    <div className="title">
                        <div className="name">
                            <div>{ScheduleStore.jobName}</div>
                            <div className="buff">
                                {ScheduleStore.highQuality && (<HighQuality />)}
                                {ScheduleStore.buff && (<Buff />)}
                            </div>
                        </div>
                        <div className="level">
                            {ScheduleStore.currentLevel}级 {'( '}{ScheduleStore.currentExp.toLocaleString()} / {ScheduleStore.currentExpToNext.toLocaleString()}{' )'} → {ScheduleStore.targetLevel}级 {'( '}{ScheduleStore.targetLevel == 90 ? '--' : ScheduleStore.targetExp.toLocaleString()} / {ScheduleStore.targetLevel == 90 ? '--' : ScheduleStore.targetExpToNext.toLocaleString()}{' )'}
                        </div>
                    </div>
                </div>
                <div className="challengeLogAndJobQuest">
                    <div className="table" onClick={() => {
                        ScheduleStore.scheduleSelectedUpdate(1);
                        MainStore.boardStatusUpdate(2);
                    }}>
                        <div className="title">最省限额方案</div>
                        <div className="introduction">以更少的理符限额达到目标，但不考虑成本与其他费用</div>
                        <div className="leveAllowance">
                            <img src="http://oss.coinaqrs.com/ffxivasset/061422_hr1.png" />
                            <div className="text">计划消耗 {SchemeStore.schemeAllowanceAllowance} 个理符限额</div>
                        </div>
                        <div className="experience">
                            <img src="http://oss.coinaqrs.com/ffxivasset/065001_hr1.png" />
                            <div className="content">
                                <div className="text">计划可获得 {(SchemeStore.schemeAllowanceTotalExpGains).toLocaleString()} 点经验值</div>
                                <div className="description">含溢出 {(SchemeStore.schemeAllowanceActualTotalExp - SchemeStore.schemeAllowanceTargetTotalExp).toLocaleString()} 点</div>
                            </div>
                        </div>
                        <div className="gil">
                            <img src="http://oss.coinaqrs.com/ffxivasset/061525_hr1.png" />
                            <div className="content">
                                <div className="text">计划可回收 {SchemeStore.schemeAllowanceTotalGilGains.toLocaleString()} 金币</div>
                                <div className="description">合计后实际价格为 {SchemeStore.schemeAllowanceDirectMaterialPrice == 0 ? '-' : (SchemeStore.schemeAllowancePrice < SchemeStore.schemeAllowanceTotalGilGains ? 0 : SchemeStore.schemeAllowancePrice - SchemeStore.schemeAllowanceTotalGilGains).toLocaleString()} 金币</div>
                            </div>
                        </div>
                        <div className="storage">
                            <img src="http://oss.coinaqrs.com/ffxivasset/060412_hr1.png" />
                            <div className="text">计划需要预留 {SchemeStore.schemeAllowanceItemStorage} 格物品储存空间</div>
                        </div>
                        <div className="duration">
                            <img src="http://oss.coinaqrs.com/ffxivasset/061535_hr1.png" />
                            <div className="text">计划该方案的制作流程将耗时 {SchemeStore.schemeAllowanceDuration} 分钟</div>
                        </div>
                        <div className="challengeLog">
                            <div className="challenge">
                                <img src="http://oss.coinaqrs.com/ffxivasset/061811_hr1.png" />
                                <div className="content">
                                    <div className="title">挑战理符任务次数 {'('} {SchemeStore.schemeAllowanceLogTimesProgress > 20 ? 20 : SchemeStore.schemeAllowanceLogTimesProgress} / 20 {')'}</div>
                                    <div className="description">完成20次理符任务。</div>
                                </div>
                            </div>
                            <div className="challenge">
                                <img src="http://oss.coinaqrs.com/ffxivasset/061811_hr1.png" />
                                <div className="content">
                                    <div className="title">理符任务类型称霸 {'('} {SchemeStore.schemeAllowanceLogTypesProgress > 5 ? 5 : SchemeStore.schemeAllowanceLogTypesProgress} / 5 {')'}</div>
                                    <div className="description">完成5种不同类型的理符任务。</div>
                                </div>
                            </div>
                            <div className="leveTypeCompletion">
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeAllowanceLogTypesCompletion.includes(19) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">筹集委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeAllowanceLogTypesCompletion.includes(18) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">1-68/80-88级(大规模)制作委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeAllowanceLogTypesCompletion.includes(26) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">20-68级(大规模)批发委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeAllowanceLogTypesCompletion.includes(46) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">70-78级制作委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeAllowanceLogTypesCompletion.includes(47) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">70-78级批发委托</div>
                                </div>
                            </div>
                        </div>
                        <div className="boundary_line" />
                        <div className="priceTag">
                            <img src="http://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
                            <div className="text">{SchemeStore.schemeAllowanceDirectMaterialPrice == 0 ? '-' : SchemeStore.schemeAllowancePrice.toLocaleString()}</div>
                        </div>
                    </div>
                    <div className="table" onClick={() => {
                        ScheduleStore.scheduleSelectedUpdate(2);
                        MainStore.boardStatusUpdate(2);
                    }}>
                        <div className="title">性价比方案</div>
                        <div className="introduction">以更少的成本获得更多的经验，但不考虑理符限额数量</div>
                        <div className="leveAllowance">
                            <img src="http://oss.coinaqrs.com/ffxivasset/061422_hr1.png" />
                            <div className="text">计划消耗 {SchemeStore.schemeCostAllowance} 个理符限额</div>
                        </div>
                        <div className="experience">
                            <img src="http://oss.coinaqrs.com/ffxivasset/065001_hr1.png" />
                            <div className="content">
                                <div className="text">计划可获得 {(SchemeStore.schemeCostTotalExpGains).toLocaleString()} 点经验值</div>
                                <div className="description">含溢出 {(SchemeStore.schemeCostActualTotalExp - SchemeStore.schemeCostTargetTotalExp).toLocaleString()} 点</div>
                            </div>
                        </div>
                        <div className="gil">
                            <img src="http://oss.coinaqrs.com/ffxivasset/061525_hr1.png" />
                            <div className="content">
                                <div className="text">计划可回收 {SchemeStore.schemeCostTotalGilGains.toLocaleString()} 金币</div>
                                <div className="description">合计后实际价格为 {SchemeStore.schemeCostDirectMaterialPrice == 0 ? '-' : (SchemeStore.schemeCostPrice < SchemeStore.schemeCostTotalGilGains ? 0 : SchemeStore.schemeCostPrice - SchemeStore.schemeCostTotalGilGains).toLocaleString()} 金币</div>
                            </div>
                        </div>
                        <div className="storage">
                            <img src="http://oss.coinaqrs.com/ffxivasset/060412_hr1.png" />
                            <div className="text">计划需要预留 {SchemeStore.schemeCostItemStorage} 格物品储存空间</div>
                        </div>
                        <div className="duration">
                            <img src="http://oss.coinaqrs.com/ffxivasset/061535_hr1.png" />
                            <div className="text">计划该方案的制作流程将耗时 {SchemeStore.schemeCostDuration} 分钟</div>
                        </div>
                        <div className="challengeLog">
                            <div className="challenge">
                                <img src="http://oss.coinaqrs.com/ffxivasset/061811_hr1.png" />
                                <div className="content">
                                    <div className="title">挑战理符任务次数 {'('} {SchemeStore.schemeCostLogTimesProgress > 20 ? 20 : SchemeStore.schemeCostLogTimesProgress} / 20 {')'}</div>
                                    <div className="description">完成20次理符任务。</div>
                                </div>
                            </div>
                            <div className="challenge">
                                <img src="http://oss.coinaqrs.com/ffxivasset/061811_hr1.png" />
                                <div className="content">
                                    <div className="title">理符任务类型称霸 {'('} {SchemeStore.schemeCostLogTypesProgress > 5 ? 5 : SchemeStore.schemeCostLogTypesProgress} / 5 {')'}</div>
                                    <div className="description">完成5种不同类型的理符任务。</div>
                                </div>
                            </div>
                            <div className="leveTypeCompletion">
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeCostLogTypesCompletion.includes(19) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">筹集委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeCostLogTypesCompletion.includes(18) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">1-68/80-88级(大规模)制作委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeCostLogTypesCompletion.includes(26) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">20-68级(大规模)批发委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeCostLogTypesCompletion.includes(46) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">70-78级制作委托</div>
                                </div>
                                <div className="type">
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/${SchemeStore.schemeCostLogTypesCompletion.includes(47) ? '071045' : '071041'}_hr1.png`} />
                                    <div className="text">70-78级批发委托</div>
                                </div>
                            </div>
                        </div>
                        <div className="boundary_line" />
                        <div className="priceTag">
                            <img src="http://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
                            <div className="text">{SchemeStore.schemeCostDirectMaterialPrice == 0 ? '-' : SchemeStore.schemeCostPrice.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
});