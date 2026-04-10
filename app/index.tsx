import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const handleAddToCart = () => {
    Alert.alert('Thông báo', 'Đã thêm món ăn vào giỏ hàng!');
  };

  const handleOrderNow = () => {
    Alert.alert('Thông báo', 'Đang chuyển đến trang thanh toán...');
  };

  const handleViewDetails = () => {
    Alert.alert('Thông báo', 'Đang mở chi tiết món ăn...');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mini Restaurant Menu</Text>
        <Text style={styles.headerSubtitle}>React Native Homework Project</Text>
      </View>

      {/* Card chính */}
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://picsum.photos/id/292/800/500' }}
          style={styles.dishImage}
        />

        <View style={styles.content}>
          <Text style={styles.dishName}>Grilled Salmon Bowl</Text>

          <Text style={styles.description} numberOfLines={3}>
            Fresh grilled salmon served with rice, avocado, vegetables, and signature sauce. 
            Healthy, delicious, and full of flavor.
          </Text>

          {/* Giá + Badge */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>$12.99</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BEST SELLER</Text>
            </View>
          </View>

          {/* Hai nút nằm ngang */}
          <View style={styles.rowButtons}>
            <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.orderNowBtn} onPress={handleOrderNow}>
              <Text style={styles.orderNowText}>Order Now</Text>
            </TouchableOpacity>
          </View>

          {/* Nút View Details nằm dưới */}
          <TouchableOpacity style={styles.viewDetailsBtn} onPress={handleViewDetails}>
            <Text style={styles.viewDetailsText}>VIEW DETAILS</Text>
          </TouchableOpacity>

          <Text style={styles.platformText}>Special layout for Android</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1c1c1c',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  dishImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
  },
  dishName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1c1c1c',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 22,
    marginBottom: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e63946',
  },
  badge: {
    backgroundColor: '#fff3b0',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginLeft: 12,
  },
  badgeText: {
    color: '#d97706',
    fontSize: 13,
    fontWeight: '600',
  },

  /* === Phần nút ngang === */
  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,                    // khoảng cách giữa 2 nút
    marginBottom: 12,
  },
  addToCartBtn: {
    flex: 1,                    // chia đều không gian
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  orderNowBtn: {
    flex: 1,
    backgroundColor: '#34C759',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  orderNowText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  /* Nút View Details */
  viewDetailsBtn: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  viewDetailsText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  platformText: {
    textAlign: 'center',
    marginTop: 25,
    color: '#888888',
    fontSize: 13,
  },
});

export default App;