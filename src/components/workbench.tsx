import * as React from 'react';
import { observer } from 'mobx-react';

import Header from './workbench/header';
import Body from './workbench/body';

import MainStore from '../store/main';

export default observer(class Workbench extends React.Component {
    render() {
        return (
            <div className="board workbench" style={{
                visibility: MainStore.boardStatus == 3 ? 'visible' : 'hidden',
                opacity: MainStore.boardStatus == 3 ? '1' : '0',
                transform: MainStore.boardStatus == 3 ? 'scale(1)' : 'scale(.9)'
                }}>
                    <Header />
                    <Body />
            </div>
        )
    }
});