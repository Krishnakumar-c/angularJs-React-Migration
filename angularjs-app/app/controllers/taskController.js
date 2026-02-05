/**
 * Task Controller - AngularJS Controller Pattern
 * Demonstrates typical AngularJS controller with $scope
 * This will be converted to React functional component in Use Case 2
 */

taskApp.controller('TaskController', ['$scope', '$timeout', 'TaskService',
    function ($scope, $timeout, TaskService) {

        // Initialize scope variables
        $scope.tasks = [];
        $scope.newTaskName = '';
        $scope.newTaskPriority = 'medium';
        $scope.filter = 'all'; // all, active, completed
        $scope.stats = {};
        $scope.notification = null;

        // Load tasks on controller initialization
        $scope.loadTasks = function () {
            $scope.tasks = TaskService.getTasks();
            $scope.updateStats();
        };

        // Add new task
        $scope.addTask = function () {
            if ($scope.newTaskName.trim()) {
                var newTask = TaskService.addTask($scope.newTaskName, $scope.newTaskPriority);
                $scope.newTaskName = '';
                $scope.newTaskPriority = 'medium';
                $scope.loadTasks();
                $scope.showNotification('Task added successfully!', 'success');
            } else {
                $scope.showNotification('Please enter a task name', 'error');
            }
        };

        // Delete task
        $scope.deleteTask = function (id) {
            if (confirm('Are you sure you want to delete this task?')) {
                TaskService.deleteTask(id);
                $scope.loadTasks();
                $scope.showNotification('Task deleted', 'info');
            }
        };

        // Toggle task completion
        $scope.toggleComplete = function (task) {
            TaskService.toggleComplete(task.id);
            $scope.loadTasks();
        };

        // Update task stats
        $scope.updateStats = function () {
            $scope.stats = TaskService.getTaskStats();
        };

        // Filter tasks based on selected filter
        $scope.getFilteredTasks = function () {
            switch ($scope.filter) {
                case 'active':
                    return $scope.tasks.filter(function (task) {
                        return !task.completed;
                    });
                case 'completed':
                    return $scope.tasks.filter(function (task) {
                        return task.completed;
                    });
                default:
                    return $scope.tasks;
            }
        };

        // Set filter
        $scope.setFilter = function (filterType) {
            $scope.filter = filterType;
        };

        // Clear completed tasks
        $scope.clearCompleted = function () {
            if (confirm('Clear all completed tasks?')) {
                $scope.tasks.filter(function (task) {
                    return task.completed;
                }).forEach(function (task) {
                    TaskService.deleteTask(task.id);
                });
                $scope.loadTasks();
                $scope.showNotification('Completed tasks cleared', 'success');
            }
        };

        // Show notification (demonstrates $scope and $timeout usage)
        $scope.showNotification = function (message, type) {
            $scope.notification = {
                message: message,
                type: type
            };

            // Auto-hide after 3 seconds
            $timeout(function () {
                $scope.notification = null;
            }, 3000);
        };

        // Watch for filter changes (demonstrates $scope.$watch)
        $scope.$watch('filter', function (newVal, oldVal) {
            if (newVal !== oldVal) {
                console.log('Filter changed from', oldVal, 'to', newVal);
            }
        });

        // Initialize the controller
        $scope.loadTasks();
    }
]);
