import AppNavigator from './navigation/appNavigator';
import AppProvider from './context/AppProvider';

export default function App() {
    return (
        <AppProvider>
            <AppNavigator/>
        </AppProvider>
    );
}