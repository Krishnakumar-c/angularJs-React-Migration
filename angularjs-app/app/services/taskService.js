/**
 * Task Service - AngularJS Service Pattern
 * Demonstrates typical AngularJS service for data management
 * This will be converted to React hooks/context in Use Case 2
 */

taskApp.service('TaskService', function () {
    // Private data store (simulates backend data)
    var tasks = [
        { id: 1, name: 'Learn AngularJS patterns', completed: true, priority: 'high', createdAt: '2026-02-01' },
        { id: 2, name: 'Build demo application', completed: true, priority: 'high', createdAt: '2026-02-02' },
        { id: 3, name: 'Migrate to React using AI', completed: false, priority: 'high', createdAt: '2026-02-03' },
        { id: 4, name: 'Document migration workflow', completed: false, priority: 'medium', createdAt: '2026-02-04' },
        { id: 5, name: 'Present POC to stakeholders', completed: false, priority: 'medium', createdAt: '2026-02-05' }
    ];

    var nextId = 6;

    // Public API
    this.getTasks = function () {
        return angular.copy(tasks);
    };

    this.getTask = function (id) {
        return angular.copy(tasks.find(function (task) {
            return task.id === id;
        }));
    };

    this.addTask = function (taskName, priority) {
        var newTask = {
            id: nextId++,
            name: taskName,
            completed: false,
            priority: priority || 'low',
            createdAt: new Date().toISOString().split('T')[0]
        };
        tasks.push(newTask);
        return newTask;
    };

    this.deleteTask = function (id) {
        var index = tasks.findIndex(function (task) {
            return task.id === id;
        });
        if (index !== -1) {
            tasks.splice(index, 1);
            return true;
        }
        return false;
    };

    this.toggleComplete = function (id) {
        var task = tasks.find(function (task) {
            return task.id === id;
        });
        if (task) {
            task.completed = !task.completed;
            return task;
        }
        return null;
    };

    this.updateTask = function (id, updates) {
        var task = tasks.find(function (task) {
            return task.id === id;
        });
        if (task) {
            angular.extend(task, updates);
            return task;
        }
        return null;
    };

    this.getTaskStats = function () {
        return {
            total: tasks.length,
            completed: tasks.filter(function (t) { return t.completed; }).length,
            pending: tasks.filter(function (t) { return !t.completed; }).length,
            highPriority: tasks.filter(function (t) { return t.priority === 'high' && !t.completed; }).length
        };
    };
});
