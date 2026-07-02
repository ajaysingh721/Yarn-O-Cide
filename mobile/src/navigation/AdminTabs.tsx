import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CustomOrdersScreen } from '../screens/CustomOrdersScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { InventoryScreen } from '../screens/InventoryScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { SubscribersScreen } from '../screens/SubscribersScreen';

const Tab = createBottomTabNavigator();

export function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTitleStyle: {
          color: '#101828',
          fontWeight: '700',
        },
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#eaecf0',
        },
        tabBarActiveTintColor: '#d92d20',
        tabBarInactiveTintColor: '#667085',
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Inventory" component={InventoryScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Custom" component={CustomOrdersScreen} />
      <Tab.Screen name="Subscribers" component={SubscribersScreen} />
    </Tab.Navigator>
  );
}
