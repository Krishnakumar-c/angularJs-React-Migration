/**
 * Task Item Directive - AngularJS Directive Pattern
 * Demonstrates custom directive with isolated scope
 * This will be converted to React component in Use Case 2
 */

taskApp.directive('taskItem', function () {
    return {
        restrict: 'E',
        scope: {
            task: '=',
            onDelete: '&',
            onToggle: '&'
        },
        template: `
            <div class="task-item" ng-class="{
                'completed': task.completed,
                'priority-high': task.priority === 'high',
                'priority-medium': task.priority === 'medium',
                'priority-low': task.priority === 'low'
            }">
                <div class="task-checkbox">
                    <input type="checkbox" 
                           id="task-{{task.id}}"
                           ng-model="task.completed" 
                           ng-change="onToggle({task: task})">
                    <label for="task-{{task.id}}"></label>
                </div>
                
                <div class="task-content">
                    <div class="task-name" ng-class="{'strikethrough': task.completed}">
                        {{task.name}}
                    </div>
                    <div class="task-meta">
                        <span class="priority-badge" ng-class="'priority-' + task.priority">
                            {{task.priority}}
                        </span>
                        <span class="task-date">{{task.createdAt}}</span>
                    </div>
                </div>
                
                <div class="task-actions">
                    <button class="btn-delete" 
                            ng-click="onDelete({id: task.id})"
                            title="Delete task">
                        🗑️
                    </button>
                </div>
            </div>
        `,
        link: function (scope, element, attrs) {
            // Directive link function (demonstrates DOM manipulation)
            element.on('mouseenter', function () {
                element.addClass('hover');
            });

            element.on('mouseleave', function () {
                element.removeClass('hover');
            });

            // Cleanup on destroy
            scope.$on('$destroy', function () {
                element.off('mouseenter');
                element.off('mouseleave');
            });
        }
    };
});
