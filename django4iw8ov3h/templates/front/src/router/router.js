import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import yuejiinfoList from '../pages/yuejiinfo/list'
import yuejiinfoDetail from '../pages/yuejiinfo/detail'
import yuejiinfoAdd from '../pages/yuejiinfo/add'
import yuejiinfoforecastList from '../pages/yuejiinfoforecast/list'
import yuejiinfoforecastDetail from '../pages/yuejiinfoforecast/detail'
import yuejiinfoforecastAdd from '../pages/yuejiinfoforecast/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'
import discussyuejiinfoList from '../pages/discussyuejiinfo/list'
import discussyuejiinfoDetail from '../pages/discussyuejiinfo/detail'
import discussyuejiinfoAdd from '../pages/discussyuejiinfo/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'yuejiinfo',
					component: yuejiinfoList
				},
				{
					path: 'yuejiinfoDetail',
					component: yuejiinfoDetail
				},
				{
					path: 'yuejiinfoAdd',
					component: yuejiinfoAdd
				},
				{
					path: 'yuejiinfoforecast',
					component: yuejiinfoforecastList
				},
				{
					path: 'yuejiinfoforecastDetail',
					component: yuejiinfoforecastDetail
				},
				{
					path: 'yuejiinfoforecastAdd',
					component: yuejiinfoforecastAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'aboutus',
					component: aboutusList
				},
				{
					path: 'aboutusDetail',
					component: aboutusDetail
				},
				{
					path: 'aboutusAdd',
					component: aboutusAdd
				},
				{
					path: 'discussyuejiinfo',
					component: discussyuejiinfoList
				},
				{
					path: 'discussyuejiinfoDetail',
					component: discussyuejiinfoDetail
				},
				{
					path: 'discussyuejiinfoAdd',
					component: discussyuejiinfoAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
