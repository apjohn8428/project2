import { useContext, useState } from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';
import { TodoContext } from '../App';

function TodoList() {
    const [search, setSearch] = useState("");
    const {todoList, onUpdate, onDelete} = useContext(TodoContext);
    
    function onChangeSearch(e) {
        setSearch(e.target.value);
    }

    function getSearchResult() { //search 결과가 todo에 저장되는 함수
        if(search === "") { // 모든 item이 todo에 포함
            return todoList;
        } else { //검색어로 필터링된 todo를 반환
            return todoList.filter((item) => item.content.tolowerCase().includes(search.toLowerCase()));
        } //tolowerChase(): 소문자 변환 
    }

    return(
        <div className="TodoList">
            <h3>Todo List 🌱</h3>
            <input value={search} onChange={onChangeSearch} className="searchBar" placeholder="검색어를 입력하세요" />
            <div className="list_wrapper">
                {
                    getSearchResult().map((item) => (
                    <TodoItem key={item.id} {...item} onUpdate={onUpdate} onDelete={onDelete} />
                    ))
                }
            </div>
        </div>
    );
}

/* <TodoItem id={item.id} content={item.content} isDone={item.isDone} createDate={item.createDate}/> 
위 코드를 구조 분해 할당을 이용하여 단순화 */

export default TodoList;