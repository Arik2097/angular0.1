import { Routes } from '@angular/router';
import { HeroesPage } from './heroes-page/heroes-page';
import { ProductPage } from './product-page/product-page';
import { TaskPage } from './task-page/task-page';
import { ShoppingPage } from './shopping-page/shopping-page';
import { UsersPage } from './users-page/users-page';
import { PostsPage } from './posts-page/posts-page';

export const routes: Routes = [
    {path: 'heroes', component: HeroesPage},
    {path: 'products', component: ProductPage},
    {path: 'tasks', component: TaskPage},
    {path: 'shopping', component: ShoppingPage},
    {path: 'users', component: UsersPage },
    {path: 'posts', component: PostsPage}
];
