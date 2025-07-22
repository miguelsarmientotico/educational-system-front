const componentsRoutes = [
  {
    path: '/components',
    name: 'Components',
    component: () => import("./TheSandbox.vue"),
    children: [
      {
          path: 'user-card-profile/',
          name: 'UserCardProfile',
          component: () => import('@/components/molecules/sidebar/UserCardProfile.vue')
      },
      {
          path: 'user-card-type-navigation/',
          name: 'UserCardTypeNavigation',
          component: () => import('@/components/molecules/sidebar/UserCardTypeNavigation.vue')
      },
      {
          path: 'user-card-navigation/',
          name: 'UserCardNavigation',
          component: () => import('@/components/organisms/sidebar/UserCardNavigation.vue')
      },
      {
          path: 'user-card-navigation-options/',
          name: 'UserCardNavigationOptions',
          component: () => import('@/components/organisms/sidebar/UserCardNavigationOptions.vue')
      },
      {
          path: 'user-sidebar/',
          name: 'UserSidebar',
          component: () => import('@/components/organisms/sidebar/UserSidebar.vue')
      },
      {
          path: 'escuela-sidebar/',
          name: 'EscuelaSidebar',
          component: () => import('@/components/organisms/sidebar/EscuelaSidebar.vue')
      },
      {
          path: 'menu-item/',
          name: 'MenuItem',
          component: () => import('@/layout/AppMenuItem.vue')
      },
      {
          path: 'app-menu/',
          name: 'AppMenu',
          component: () => import('@/components/organisms/AppMenu.vue')
      },
      {
          path: 'user-header/',
          name: 'UserHeader',
          component: () => import('@/components/organisms/UserHeader.vue')
      },
    ]
  },
];

export default componentsRoutes;
