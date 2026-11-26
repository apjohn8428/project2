import './TodoList.css';

function TodoList() {
    return(
        <div className="TodoList">
            <h3>Todo List 🌱</h3>
            <input className="searchBar" placeholder="검색어를 입력하세요" />
        </div>
    );
}

export default TodoList;