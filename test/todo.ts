import { expect } from "chai";
import { ethers } from "hardhat";

describe("Todo Contract", function () {
  async function deployTodo() {
    const Todo = await ethers.getContractFactory("Todo");
    const todo = await Todo.deploy();
    return { todo };
  }

  it("Should create a task", async function () {
    const { todo } = await deployTodo();

    await todo.createTask("Learn Hardhat");

    const task = await todo.tasks(0);
    expect(task.content).to.equal("Learn Hardhat");
    expect(task.completed).to.equal(false);
  });

  it("Should complete a task", async function () {
    const { todo } = await deployTodo();

    await todo.createTask("Learn Hardhat");
    await todo.completeTask(0);

    const task = await todo.tasks(0);
    expect(task.completed).to.equal(true);
  });
});