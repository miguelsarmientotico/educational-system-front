import AppLayout from './layout/AppLayout.vue';
import type { RouteRecordRaw } from 'vue-router';

const DemoRoutes:Array<RouteRecordRaw> = [
  {
    path: '/example',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'demo-dashboard',
        component: () => import('./views/Dashboard.vue')
      },
      {
        path: 'uikit/formlayout',
        name: 'demo-formlayout',
        component: () => import('./views/uikit/FormLayout.vue')
      },
      {
        path: 'uikit/input',
        name: 'demo-input',
        component: () => import('./views/uikit/InputDoc.vue')
      },
      {
        path: 'uikit/button',
        name: 'demo-button',
        component: () => import('./views/uikit/ButtonDoc.vue')
      },
      {
        path: 'uikit/table',
        name: 'demo-table',
        component: () => import('./views/uikit/TableDoc.vue')
      },
      {
        path: 'uikit/list',
        name: 'demo-list',
        component: () => import('./views/uikit/ListDoc.vue')
      },
      {
        path: 'uikit/tree',
        name: 'demo-tree',
        component: () => import('./views/uikit/TreeDoc.vue')
      },
      {
        path: 'uikit/panel',
        name: 'demo-panel',
        component: () => import('./views/uikit/PanelsDoc.vue')
      },

      {
        path: 'uikit/overlay',
        name: 'demo-overlay',
        component: () => import('./views/uikit/OverlayDoc.vue')
      },
      {
        path: 'uikit/media',
        name: 'demo-media',
        component: () => import('./views/uikit/MediaDoc.vue')
      },
      {
        path: 'uikit/message',
        name: 'demo-message',
        component: () => import('./views/uikit/MessagesDoc.vue')
      },
      {
        path: 'uikit/file',
        name: 'demo-file',
        component: () => import('./views/uikit/FileDoc.vue')
      },
      {
        path: 'uikit/menu',
        name: 'demo-menu',
        component: () => import('./views/uikit/MenuDoc.vue')
      },
      {
        path: 'uikit/charts',
        name: 'demo-charts',
        component: () => import('./views/uikit/ChartDoc.vue')
      },
      {
        path: 'uikit/misc',
        name: 'demo-misc',
        component: () => import('./views/uikit/MiscDoc.vue')
      },
      {
        path: 'uikit/timeline',
        name: 'demo-timeline',
        component: () => import('./views/uikit/TimelineDoc.vue')
      },
      {
        path: 'pages/empty',
        name: 'demo-empty',
        component: () => import('./views/pages/Empty.vue')
      },
      {
        path: 'pages/crud',
        name: 'demo-crud',
        component: () => import('./views/pages/Crud.vue')
      },
      {
        path: 'documentation',
        name: 'demo-documentation',
        component: () => import('./views/pages/Documentation.vue')
      }
    ]
  },
  {
    path: '/example/landing',
    name: 'demo-landing',
    component: () => import('./views/pages/Landing.vue')
  },
  {
    path: '/example/pages/notfound',
    name: 'demo-notfound',
    component: () => import('./views/pages/NotFound.vue')
  },

  {
    path: '/example/auth/login',
    name: 'demo-login',
    component: () => import('./views/pages/auth/Login.vue')
  },
  {
    path: '/example/auth/access',
    name: 'demo-accessDenied',
    component: () => import('./views/pages/auth/Access.vue')
  },
  {
    path: '/example/auth/error',
    name: 'demo-error',
    component: () => import('./views/pages/auth/Error.vue')
  }
]

export default DemoRoutes;
