<?php

/*
|--------------------------------------------------------------------------
| Admin navigation
|--------------------------------------------------------------------------
|
| Items whose route does not exist yet are hidden, so phase 08 only needs
| to add the routes.
|
*/

return [

    'nav' => [
        ['label' => 'Dashboard', 'route' => 'admin.dashboard', 'icon' => 'grid'],
        ['label' => 'Stories', 'route' => 'admin.stories.index', 'icon' => 'book'],
        ['label' => 'Programmes', 'route' => 'admin.programmes.index', 'icon' => 'leaf'],
        ['label' => 'Activities', 'route' => 'admin.activities.index', 'icon' => 'gift'],
        ['label' => 'Messages', 'route' => 'admin.messages.index', 'icon' => 'mail', 'badge' => 'unreadMessagesCount'],
        ['label' => 'Settings', 'route' => 'admin.settings.edit', 'icon' => 'settings'],
        ['label' => 'Admin users', 'route' => 'admin.users.index', 'icon' => 'people'],
    ],

];
