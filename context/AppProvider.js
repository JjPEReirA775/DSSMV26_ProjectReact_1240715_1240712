import React, { Component } from 'react';
import { Provider } from './AppContext';
import reducer from './Reducer';
import { initialState } from './initialState';

class AppProvider extends Component {
    constructor(props) {
        super(props);
        this.state = initialState;
    }

    // o dispatcher: aplica o reducer ao estado atual e guarda o resultado
    dispatch = (action) => this.setState((state) => reducer(state, action));

    render() {
        return (
            <Provider value={{ state: this.state, dispatch: this.dispatch }}>
                {this.props.children}
            </Provider>
        );
    }
}

export default AppProvider;