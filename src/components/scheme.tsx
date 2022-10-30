import * as React from 'react';
import { observer } from 'mobx-react';

import Header from './scheme/header';
import Body from './scheme/body';

import MainStore from '../store/main';

export default observer(class Scheme extends React.Component {
    render() {
        return (
            <div className="board result_board" style={{
                visibility: MainStore.boardStatus == 1 ? 'visible' : 'hidden',
                opacity: MainStore.boardStatus == 1 ? '1' : '0',
                transform: MainStore.boardStatus == 1 ? 'scale(1)' : 'scale(.9)'
                }}>
                    <Header />
                    <Body />
            </div>
        )
    }
});