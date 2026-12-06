import { Routes } from '@angular/router';
import { Guestlayout } from './layout/guestlayout/guestlayout';
import { Home } from './guest/home/home';
import { About } from './guest/about/about';
import { ViewGifts } from './guest/view-gifts/view-gifts';
import { Categories } from './guest/categories/categories';
import { GiftDetails } from './guest/gift-details/gift-details';
import { CustomizeGift } from './guest/customize-gift/customize-gift';
import { LoginComponent } from './guest/login/login';
import { RegisterComponent } from './guest/register/register';
import { ContactUs } from './guest/contact-us/contact-us';
import { Faqs } from './guest/faqs/faqs';
import { Userlayout } from './layout/userlayout/userlayout';
import { Profile } from './user/profile/profile';
import { Uhome } from './user/uhome/uhome';
import { UserCustomizeGift } from './user/customize-gift/customize-gift';
import { Dashboard } from './user/dashboard/dashboard';
import { BrowseGift } from './user/browse-gift/browse-gift';
import { PreviewGift } from './user/preview-gift/preview-gift';
import { Wishlist } from './user/wishlist/wishlist';
import { Cart } from './user/cart/cart';
import { PlaceOrder } from './user/place-order/place-order';
import { OrderHistory } from './user/order-history/order-history';
import { TrackOrder } from './user/track-order/track-order';
import { GiveFeedback } from './user/give-feedback/give-feedback';
import { Adminlayout } from './layout/adminlayout/adminlayout';
import { AdminLogin } from './admin/admin-login/admin-login';
import { AdminDashboard } from './admin/dashboard/dashboard';
import { ManageGifts } from './admin/manage-gifts/manage-gifts';
import { ManageCategories } from './admin/manage-categories/manage-categories';
import { ManageUsers } from './admin/manage-users/manage-users';
import { ManageOrders } from './admin/manage-orders/manage-orders';
import { ManageCustomization } from './admin/manage-customization/manage-customization';
import { ManageReviews } from './admin/manage-reviews/manage-reviews';
import { ManageOffers } from './admin/manage-offers/manage-offers';
import { Reports } from './admin/reports/reports';
import { ManagePayment } from './admin/manage-payment/manage-payment';

export const routes: Routes = [
    {
        path: '',
        component: Guestlayout,
        children: [
            { path: '', component: Home },
            { path: 'about', component: About },
            { path: 'view-gifts', component: ViewGifts },
            { path: 'categories', component: Categories },
            { path: 'gift-details', component: GiftDetails },
            { path: 'customize', component: CustomizeGift },
            { path: 'login', component: LoginComponent },
            { path: 'register', component: RegisterComponent },
            { path: 'contact', component: ContactUs },
            { path: 'faqs', component: Faqs },
        ]
    },
    {
        path: "user",
        component: Userlayout,
        children: [
            { path: '', component: Uhome },
            { path: 'dashboard', component: Dashboard },
            { path: 'profile', component: Profile },
            { path: 'browse-gift', component: BrowseGift },
            { path: 'customize-gift', component: UserCustomizeGift },
            { path: 'preview-gift', component: PreviewGift },
            { path: 'wishlist', component: Wishlist },
            { path: 'cart', component: Cart },
            { path: 'place-order', component: PlaceOrder },
            { path: 'order-history', component: OrderHistory },
            { path: 'track-order', component: TrackOrder },
            { path: 'give-feedback', component: GiveFeedback },
        ]
    },
    {
        path: 'admin',
        component: Adminlayout,
        children: [
            { path: 'login', component: AdminLogin },
            { path: 'dashboard', component: AdminDashboard },
            { path: 'manage-gifts', component: ManageGifts },
            { path: 'manage-categories', component: ManageCategories },
            { path: 'manage-users', component: ManageUsers },
            { path: 'manage-orders', component: ManageOrders },
            { path: 'manage-payment', component: ManagePayment },
            { path: 'manage-customization', component: ManageCustomization },
            { path: 'manage-reviews', component: ManageReviews },
            { path: 'manage-offers', component: ManageOffers },
            { path: 'reports', component: Reports },
        ]
    }
];