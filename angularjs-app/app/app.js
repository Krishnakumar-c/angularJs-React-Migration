/**
 * Main AngularJS Application Module
 * This demonstrates typical AngularJS 1.x patterns for migration POC
 */

// Define the main application module with ngRoute dependency
var taskApp = angular.module('taskApp', ['ngRoute']);

// Configure routing
taskApp.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'app/views/tasks.html',
            controller: 'TaskController'
        })
        .when('/about', {
            templateUrl: 'app/views/about.html'
        })
        .otherwise({
            redirectTo: '/'
        });
}]);

// Optional: Application run block
taskApp.run(['$rootScope', function($rootScope) {
    console.log('AngularJS Task Manager App Started');
    $rootScope.appVersion = '1.0.0';
}]);
