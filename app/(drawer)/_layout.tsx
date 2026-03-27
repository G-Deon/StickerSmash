import { MaterialIcons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';

const DrawerLayout = () => {
  return (
    <Drawer>
      <Drawer.Screen
        name="desafio-matematico"
        options={{
          headerTitle: 'Desafio Matemático',
          drawerLabel: 'Desafio Matemático',
          drawerIcon: ({ size, color }) => (
            <MaterialIcons name="calculate" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
};

export default DrawerLayout;
