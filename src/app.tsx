import * as React from 'react';

import Customization from './components/customization';
import Scheme from './components/scheme';
import Schedule from './components/schedule';
import Workbench from './components/workbench';
import Reservation from './components/reservation';
import { About } from './components/about';

export class App extends React.Component {
    render() {
        return (
            <div className="app">
                <div className="board_container">
					<Customization />
                    <Scheme />
                    <Schedule />
                    <Workbench />
                    <Reservation />
                </div>
                <About />
                <div id="tooltip" />
            </div>
        )
    }
}