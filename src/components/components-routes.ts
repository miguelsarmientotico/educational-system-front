const componentsRoutes = [
  {
    path: '/components',
    name: 'Components',
    children: [
      {
          path: 'user-header/',
          name: 'UserHeader',
          component: () => import('@/components/organisms/UserHeader.vue')
      }
    ]
  },
];

export default componentsRoutes;
