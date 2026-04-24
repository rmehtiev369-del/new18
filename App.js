import { useState } from 'react';

// 1
function SimpleCounter() {
    const [count, setCount] = useState(0);

    function plus() {
        setCount(count + 1);
    }

    function minus() {
        setCount(count - 1);
    }

    function reset() {
        setCount(0);
    }

    return (
        <div>
            <p>Текущее значение: {count}</p>
            <button onClick={plus}>+1</button>
            <button onClick={minus}>-1</button>
            <button onClick={reset}>Сброс</button>
        </div>
    );
}

// 2
function ColorChanger() {
    const [color, setColor] = useState('white');

    function setRed() {
        setColor('red');
    }

    function setBlue() {
        setColor('blue');
    }

    return (
        <div style={{
            padding: '20px',
            backgroundColor: color,
            border: '1px solid #ccc'
        }}>
            <h2>Цвет фона: {color}</h2>
            <button onClick={setRed}>Красный</button>
            <button onClick={setBlue}>Синий</button>
        </div>
    );
}

// 3
function TextDisplay() {
    const [inputValue, setInputValue] = useState('');

    return (
        <div>
            <input
                type="text"
                placeholder="Напишите что-нибудь"
                onChange={(e) => setInputValue(e.target.value)}
            />
            <p>Вы ввели: {inputValue}</p>
        </div>
    );
}

//  4
function PasswordToggle() {
    const [isVisible, setIsVisible] = useState(false);
    const [pwd, setPwd] = useState('');

    return (
        <div>
            <input
                type={isVisible ? 'text' : 'password'}
                placeholder="Введите пароль"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
            />
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'Скрыть пароль' : 'Показать пароль'}
            </button>
        </div>
    );
}

//  5
function UserStatus() {
    const [status, setStatus] = useState('Онлайн');

    function toggleStatus() {
        if (status === 'Онлайн') {
            setStatus('Офлайн');
        } else {
            setStatus('Онлайн');
        }
    }

    return (
        <div>
            <p>Пользователь: <strong>Анна</strong> — статус: {status}</p>
            <button onClick={toggleStatus}>
                Переключить статус
            </button>
        </div>
    );
}

//  Главный компонент App 
function App() {
    return (
        <div>
            <h2>Задание 1. Счётчик</h2>
            <SimpleCounter />

            <hr />

            <h2>Задание 2. Цвет фона</h2>
            <ColorChanger />

            <hr />

            <h2>Задание 3. Поле ввода</h2>
            <TextDisplay />

            <hr />

            <h2>Задание 4. Пароль</h2>
            <PasswordToggle />

            <hr />

            <h2>Задание 5. Статус</h2>
            <UserStatus />
        </div>
    );
}

export default App;