import * as React from 'react';

export default class Header extends React.Component {
    render() {
        return (
            <div className="header">
                <div className="title">
                    调整下面的选项来开始定制你的直升计划
                </div>
                <div className="import">
                    <button>初始化</button>
                    <button>导入</button>
                    <button>导出</button>
                </div>
            </div>
        )
    }
}