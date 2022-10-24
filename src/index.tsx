import * as React from 'react';
import * as ReactDOM from 'react-dom';

import { App } from './app';
import csv from './ts/request/csv';

import './scss/index.scss';

csv();

const root = document.getElementById('root');
ReactDOM.render(<App />, root);