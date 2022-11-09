import * as React from 'react';

import MainStore from '../../store/main';

export default class Header extends React.Component {
    render() {
        return (
            <div className="header">
                <div className="title">
                    开始制作！
                </div>
                <div className="import">
                    <button onClick={() => {
                        MainStore.boardStatusUpdate(2);
                    }}>查看方案计划表</button>
                </div>
            </div>
        )
    }
};