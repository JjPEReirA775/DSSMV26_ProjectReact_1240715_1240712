import React, { Component } from 'react';
import { Provider } from './AppContext';
import reducer from '../flux/reducer';
import { initialState } from '../flux/initialState';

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