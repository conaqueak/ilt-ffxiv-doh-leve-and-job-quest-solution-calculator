import * as React from 'react';
import { observer } from 'mobx-react';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import ScheduleStore from '../../store/schedule';

function generateTableData() {
    // 如果此时还没有生成任务数据，则先暂时不进行渲染
    if(ScheduleStore.scheduleSelected == undefined) return;

    // 此处为了减轻运算负担，所以没有对任务列表进行深拷贝，以免数据出错，请不要对该列表内容进行任何修改
    const questList = ScheduleStore.scheduleSelected.questList;
    let finalStructure = [];

    for(let i = 0; i < questList.length; i++) {
        let currentQuestStructure = [];

        if(questList[i].type == 'leve') {
            currentQuestStructure.push(<td>{i + 1}</td>);
            currentQuestStructure.push(<td className="align-right">{questList[i].level}级</td>);
            currentQuestStructure.push(
                <td className="align-left">
                    <div className="title">
                        <img src="http://oss.coinaqrs.com/ffxivasset/071041_hr1.png" />
                        <CopyToClipboard text={questList[i].title}>
                            <div className="clickToCopy">
                                {questList[i].title}
                            </div>
                        </CopyToClipboard>
                    </div>
                </td>
            );
            currentQuestStructure.push(
                <td className="align-left">
                    <div className="item">
                        <div>
                            <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(questList[i].itemIcon).substring(0, 2)}000/${ScheduleStore.highQuality ? 'hq/' : ''}0${questList[i].itemIcon}.png`} />
                            <CopyToClipboard text={questList[i].itemName}>
                                <div className="clickToCopy">
                                    {questList[i].itemName}
                                </div>
                            </CopyToClipboard>
                            <div className="hq">
                                {ScheduleStore.highQuality ? '\uE03C' : ''}
                            </div>
                        </div>
                        <div className="amount align-left">
                            ×{questList[i].itemAmount * (1 + questList[i].repeatTimes)}
                        </div>
                    </div>
                </td>
            );
            currentQuestStructure.push(<td>{1 + questList[i].repeatTimes}</td>);
            currentQuestStructure.push(<td>{questList[i].totalAllowance}</td>);
            currentQuestStructure.push(
                <td className="align-left">
                    <div>
                        <img src={`http://oss.coinaqrs.com/ffxivasset/0${questList[i].issuerAreaIcon}_hr1.png`} />
                        <CopyToClipboard text={`${questList[i].issuerPlace} (${questList[i].issuerX}, ${questList[i].issuerY})`}>
                            <div className="clickToCopy">
                                {`${questList[i].issuerPlace} (${questList[i].issuerX}, ${questList[i].issuerY})`}
                            </div>
                        </CopyToClipboard>
                    </div>
                </td>
            );

            finalStructure.push(<tr>{currentQuestStructure}</tr>);
        } else {
            let itemTypeAmount = 0;
            for(let j = 1; j < 5; j++) {
                if(questList[i][`itemID${j}`] == 0) break;
                itemTypeAmount++;
            }
            let rowSpan = itemTypeAmount ? itemTypeAmount : 1;
            for(let j = 1; j < 5; j++) {
                if(questList[i][`itemMateriaID${j}`] == 0) continue;
                rowSpan++;
            }

            currentQuestStructure.push(<td rowSpan={rowSpan}>{i + 1}</td>);
            currentQuestStructure.push(<td rowSpan={rowSpan} className="align-right">{questList[i].level}级</td>);
            currentQuestStructure.push(
                <td rowSpan={rowSpan} className="align-left">
                    <div className="title">
                        <img src="http://oss.coinaqrs.com/ffxivasset/071141_hr1.png" />
                        <CopyToClipboard text={questList[i].title}>
                            <div className="clickToCopy">
                                {questList[i].title}
                            </div>
                        </CopyToClipboard>
                    </div>
                </td>
            );
            if(itemTypeAmount > 0) {
                currentQuestStructure.push(
                    <td className="align-left">
                        <div className="item">
                            <div>
                                <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(questList[i].itemIcon1).substring(0, 2)}000/${questList[i].itemHQ1 ? 'hq/' : ''}0${questList[i].itemIcon1}.png`} />
                                <CopyToClipboard text={questList[i].itemName1}>
                                    <div className="clickToCopy">
                                        {questList[i].itemName1}
                                    </div>
                                </CopyToClipboard>
                                <div className="hq">
                                    {questList[i].itemHQ1 ? '\uE03C' : ''}
                                </div>
                            </div>
                            <div className="amount align-left">
                                ×{questList[i].itemAmount1}
                            </div>
                        </div>
                    </td>
                );
            } else {
                currentQuestStructure.push(<td>-</td>);
            }
            currentQuestStructure.push(<td rowSpan={rowSpan}>-</td>);
            currentQuestStructure.push(<td rowSpan={rowSpan}>-</td>);
            currentQuestStructure.push(
                <td rowSpan={rowSpan} className="align-left">
                    <div>
                        <img src={`http://oss.coinaqrs.com/ffxivasset/0${questList[i].issuerAreaIcon}_hr1.png`} />
                        <CopyToClipboard text={`${questList[i].issuerPlace} (${questList[i].issuerX}, ${questList[i].issuerY})`}>
                            <div className="clickToCopy">
                                {`${questList[i].issuerPlace} (${questList[i].issuerX}, ${questList[i].issuerY})`}
                            </div>
                        </CopyToClipboard>
                    </div>
                </td>
            );

            finalStructure.push(<tr>{currentQuestStructure}</tr>);

            if(questList[i].itemMateriaID1 != 0) {
                if(questList[i].itemMateriaID1 != 1) {
                    finalStructure.push(
                        <tr>
                            <td className="align-left">
                                <div className="item">
                                    <div className="materia">
                                        <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(questList[i].itemMateriaIcon1).substring(0, 2)}000/0${questList[i].itemMateriaIcon1}.png`} />
                                        <CopyToClipboard text={questList[i].itemMateriaName1}>
                                            <div className="clickToCopy">
                                                {questList[i].itemMateriaName1}
                                            </div>
                                        </CopyToClipboard>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    );
                } else {
                    finalStructure.push(
                        <tr>
                            <td className="align-left">
                                <div className="item">
                                    <div className="materia">
                                        <img src={`http://oss.coinaqrs.com/ffxivasset/icon/020000/020232.png`} />
                                        {`(任意壹型魔晶石)`}
                                    </div>
                                </div>
                            </td>
                        </tr>
                    );
                }
            }
            for(let k = 0; k < itemTypeAmount - 1; k++) {
                finalStructure.push(
                    <tr>
                        <td className="align-left">
                            <div className="item">
                                <div>
                                    <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(questList[i][`itemIcon${k + 2}`]).substring(0, 2)}000/${questList[i][`itemHQ${k + 2}`] ? 'hq/' : ''}0${questList[i][`itemIcon${k + 2}`]}.png`} />
                                    <CopyToClipboard text={questList[i][`itemName${k + 2}`]}>
                                        <div className="clickToCopy">
                                            {questList[i][`itemName${k + 2}`]}
                                        </div>
                                    </CopyToClipboard>
                                    <div className="hq">
                                        {questList[i][`itemHQ${k + 2}`] ? '\uE03C' : ''}
                                    </div>
                                </div>
                                <div className="amount align-left">
                                    ×{questList[i][`itemAmount${k + 2}`]}
                                </div>
                            </div>
                        </td>
                    </tr>
                );
                if(questList[i][`itemMateriaID${k + 2}`] != 0) {
                    if(questList[i][`itemMateriaID${k + 2}`] != 1) {
                        finalStructure.push(
                            <tr>
                                <td className="align-left">
                                    <div className="item">
                                        <div className="materia">
                                            <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(questList[i][`itemMateriaIcon${k + 2}`]).substring(0, 2)}000/0${questList[i][`itemMateriaIcon${k + 2}`]}.png`} />
                                            <CopyToClipboard text={questList[i][`itemMateriaName${k + 2}`]}>
                                                <div className="clickToCopy">
                                                    {questList[i][`itemMateriaName${k + 2}`]}
                                                </div>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        );
                    } else {
                        finalStructure.push(
                            <tr>
                                <td className="align-left">
                                    <div className="item">
                                        <div className="materia">
                                            <img src={`http://oss.coinaqrs.com/ffxivasset/icon/020000/020232.png`} />
                                            {`(任意壹型魔晶石)`}
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        );
                    }
                }
            }
        }
    }

    return (
        <tbody>
            {finalStructure}
        </tbody>
    );
}

export default observer(class Body extends React.Component {
    render() {
        return (
            <div className="table">
                <table>
                    <thead>
                        <tr>
                            <th>序号</th>
                            <th>等级</th>
                            <th>任务</th>
                            <th>交纳物品</th>
                            <th>次数</th>
                            <th>限额</th>
                            <th>接受地点</th>
                        </tr>
                    </thead>
                    {generateTableData()}
                </table>
            </div>
        )
    }
});