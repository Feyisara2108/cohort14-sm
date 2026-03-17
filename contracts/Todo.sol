// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Todo {
    struct Task {
        string content;
        bool completed;
    }

    Task[] public tasks;

    event TaskCreated(uint256 index, string content);
    event TaskCompleted(uint256 index);

    function createTask(string memory _content) public {
        tasks.push(Task(_content, false));
        emit TaskCreated(tasks.length - 1, _content);
    }

    function completeTask(uint256 _index) public {
        tasks[_index].completed = true;
        emit TaskCompleted(_index);
    }

    function getTasksCount() public view returns (uint256) {
        return tasks.length;
    }
}
