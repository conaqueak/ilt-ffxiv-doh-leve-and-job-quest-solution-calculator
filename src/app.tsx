import * as React from 'react';

import { About } from './components/about';

export class App extends React.Component {
    render() {
        return (
            <div className="app">
                <div className="board_container">
                </div>
                <About />
                <div id="tooltip" />
            </div>
        )
    }
}