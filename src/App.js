import React, { useState, useCallback } from 'react';
import CounterState from './hooks/useState';
import GetApiData from './hooks/useEffect';
import TestReducer from './hooks/useReducer';
import UseMemoExample from './hooks/useMemo';
import UseRefExample from './hooks/useRef';
import UseCallBackExample from './hooks/useCallback';
import MyContext from './hooks/MyContext';
import ComponentA from './components/componentA';
import ParentComponent from './components/parentComponent';
import UserForm from './forms/userForm';
import CounterTest from './redux/features/counter/counter';
import UserCRUD from './components/userCrud';

function App() {
  const sharedData = {
    message: 'Hello from Context!',
  };
  const [count, setCount] = useState(0);

  // useCallback to memoize the increment function
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);
  return (
    <div>
      <CounterState />
      <GetApiData />
      <TestReducer />
      <UseMemoExample />
      <UseRefExample />
      <h1>Count: {count}</h1>
      <UseCallBackExample onIncrement={handleIncrement} />
      <MyContext.Provider value={sharedData}>
        <ComponentA />
      </MyContext.Provider>
      <ParentComponent />
      <UserForm />
      <CounterTest />
      <UserCRUD />
    </div>
  );
}

export default App;
