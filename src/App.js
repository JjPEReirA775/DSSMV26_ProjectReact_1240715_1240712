import AppNavigator from './navigation/appNavigator.js';
import AppProvider from './store/AppProvider';

export default function App() {
    return (
        <AppProvider>
            <AppNavigator/>
        </AppProvider>
    );
}