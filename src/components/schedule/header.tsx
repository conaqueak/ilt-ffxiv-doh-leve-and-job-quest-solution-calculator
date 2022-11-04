import * as React from 'react';

import MainStore from '../../store/main';

import { exportLisbethOrder } from '../../ts/getQuestListDetail';

export default class Header extends React.Component {
    render() {
        return (
            <div className="header">
                <div className="title">
                    为你准备的直升计划方案已准备就绪
                </div>
                <div className="import">
                    <button onClick={() => {
                        exportLisbethOrder();
                    }}>导出为Lisbeth订单</button>
                    <button onClick={() => {
                        MainStore.boardStatusUpdate(3);
                    }}>打开工作台</button>
                    <button onClick={() => {
                        MainStore.boardStatusUpdate(1);
                    }}>重新选择方案</button>
                </div>
            </div>
        )
    }
};