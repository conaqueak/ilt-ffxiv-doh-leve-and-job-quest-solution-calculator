import * as React from 'react';
import { saveAs } from 'file-saver';

import MainStore from '../../store/main';
import CSVStore from '../../store/csv';
import ReservationStore from '../../store/reservation';

function exportAsCSV(data: any) {
    let string = '物品id,物品名称,物品一套数量,物品备货数量,物品直购材造价,市场布告板价格,商店贩售价格\n';
    for(let i = 0; i < data.length; i++) {
        if(Number(data[i].id) < 20) continue;
        const reserveAmount = Math.ceil(data[i].calculateAmount * 15 / 100) * 100;
        for(let j = 0; j < CSVStore.item.length; j++) {
            if(data[i].id == CSVStore.item[j].id) {
                const shopPrice = CSVStore.item[j].noCondition && CSVStore.item[j].purchasable ? CSVStore.item[j].shopPrice : '-';
                string = `${string}${data[i].id},${CSVStore.item[j].name},${data[i].calculateAmount},${reserveAmount},${CSVStore.item[j].craftPrice ? CSVStore.item[j].craftPrice : '无法制造'},${CSVStore.item[j].marketPrice},${shopPrice}\n`;
                break;
            }
        }
    }
    var blob = new Blob([string], {type: "text/plain;charset=utf-8"});
    saveAs(blob, `export.csv`);
}

export default class Header extends React.Component {
    render() {
        return (
            <div className="header">
                <div className="title">
                    现货储备清单
                </div>
                <div className="import">
                    <button onClick={() => {
                        exportAsCSV(ReservationStore.allJobDirectMaterialList);
                    }}>导出为CSV</button>
                    <button onClick={() => {
                        MainStore.boardStatusUpdate(0);
                    }}>返回</button>
                </div>
            </div>
        )
    }
};