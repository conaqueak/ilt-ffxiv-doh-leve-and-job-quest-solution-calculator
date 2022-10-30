import * as React from 'react';

import MainStore from '../../store/main';

export default class Header extends React.Component {
    render() {
        return (
            <div className="header">
                <div className="title">
                    在我们为你精心准备的两套方案中挑选一个
                </div>
                <div className="import">
                    <button onClick={() => {
                        MainStore.boardStatusUpdate(0);
                    }}>重新定制计划</button>
                </div>
            </div>
        )
    }
};