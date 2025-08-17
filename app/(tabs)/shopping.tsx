import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  Search, 
  ShoppingCart, 
  Package, 
  CreditCard, 
  Star,
  Heart,
  Plus,
  Minus
} from 'lucide-react-native';
import { useStrings } from '@/hooks/useStrings';

export default function ShoppingScreen() {
  const router = useRouter();
  const { getScreenString, loading } = useStrings();
  const [cartItems, setCartItems] = useState(3);
  const [wishlistItems, setWishlistItems] = useState(12);

  const handleAddToCart = () => {
    setCartItems(prev => prev + 1);
  };

  const handleRemoveFromCart = () => {
    setCartItems(prev => Math.max(0, prev - 1));
  };

  const handleToggleWishlist = () => {
    setWishlistItems(prev => prev === 12 ? 13 : 12);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient
        colors={['#1F2937', '#374151']}
        style={styles.background}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{getScreenString('shopping', 'title', 'Shopping Mode')}</Text>
          <TouchableOpacity style={styles.cartIcon}>
            <ShoppingCart size={24} color="white" />
            {cartItems > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Search & Quick Actions */}
          <LinearGradient
            colors={['#06B6D4', '#0891B2']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <Search size={20} color="white" />
              <Text style={styles.cardTitle}>{getScreenString('shopping', 'quickShopping.title', 'Quick Shopping')}</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bulletPoint}>• {getScreenString('shopping', 'quickShopping.groceries', 'Search for groceries & essentials')}</Text>
              <Text style={styles.bulletPoint}>• {getScreenString('shopping', 'quickShopping.delivery', '2-hour delivery available')}</Text>
            </View>
          </LinearGradient>

          {/* Current Orders Card */}
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <Package size={20} color="white" />
              <Text style={styles.cardTitle}>{getScreenString('shopping', 'orders.title', 'Your Orders')}</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bulletPoint}>• {getScreenString('shopping', 'orders.arrivingToday', '2 orders arriving today')}</Text>
              <Text style={styles.bulletPoint}>• {getScreenString('shopping', 'orders.outForDelivery', '1 order out for delivery')}</Text>
            </View>
          </LinearGradient>

          {/* Payment Reminder Card */}
          <LinearGradient
            colors={['#EC4899', '#BE185D']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <CreditCard size={20} color="white" />
              <Text style={styles.cardTitle}>{getScreenString('shopping', 'paymentDue.title', 'Payment Due')}</Text>
            </View>
            <View style={styles.bulletPoints}>
              <Text style={styles.bulletPoint}>• {getScreenString('shopping', 'paymentDue.creditCard', 'Credit card bill: $247.50')}</Text>
              <Text style={styles.bulletPoint}>• {getScreenString('shopping', 'paymentDue.dueDate', 'Due in 3 days')}</Text>
            </View>
          </LinearGradient>

          {/* Shopping Categories */}
          <View style={styles.categoriesCard}>
            <LinearGradient
              colors={['#8B5CF6', '#7C3AED']}
              style={styles.categoriesHeader}
            >
              <View style={styles.cardHeader}>
                <View style={styles.categoriesIcon}>
                  <Text style={styles.categoriesEmoji}>🛍️</Text>
                </View>
                <Text style={styles.cardTitle}>{getScreenString('shopping', 'categories.title', 'Shop by Category:')}</Text>
              </View>
            </LinearGradient>
            
            <View style={styles.categoriesRow}>
              <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#F59E0B' }]}>
                <Text style={styles.categoryText}>🥗</Text>
                <Text style={styles.categoryLabel}>{getScreenString('shopping', 'categories.food', 'FOOD')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#EF4444' }]}>
                <Text style={styles.categoryText}>👕</Text>
                <Text style={styles.categoryLabel}>{getScreenString('shopping', 'categories.fashion', 'FASHION')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#06B6D4' }]}>
                <Text style={styles.categoryText}>📱</Text>
                <Text style={styles.categoryLabel}>{getScreenString('shopping', 'categories.tech', 'TECH')}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Featured Products */}
          <View style={styles.productsCard}>
            <Text style={styles.sectionTitle}>{getScreenString('shopping', 'featuredProducts.title', 'Featured Products')}</Text>
            
            <View style={styles.productItem}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{getScreenString('shopping', 'featuredProducts.products.headphones.name', 'Wireless Headphones')}</Text>
                <View style={styles.ratingRow}>
                  <Star size={14} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.rating}>{getScreenString('shopping', 'featuredProducts.products.headphones.rating', '4.8 (2.1k reviews)')}</Text>
                </View>
                <Text style={styles.price}>{getScreenString('shopping', 'featuredProducts.products.headphones.price', '$89.99')}</Text>
              </View>
              <View style={styles.productActions}>
                <TouchableOpacity 
                  style={styles.wishlistButton}
                  onPress={handleToggleWishlist}
                >
                  <Heart size={16} color="#EC4899" fill={wishlistItems === 13 ? "#EC4899" : "transparent"} />
                </TouchableOpacity>
                <View style={styles.quantityControls}>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={handleRemoveFromCart}
                  >
                    <Minus size={14} color="white" />
                  </TouchableOpacity>
                  <Text style={styles.quantity}>1</Text>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={handleAddToCart}
                  >
                    <Plus size={14} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={styles.productItem}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{getScreenString('shopping', 'featuredProducts.products.smartwatch.name', 'Smart Watch Series 8')}</Text>
                <View style={styles.ratingRow}>
                  <Star size={14} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.rating}>{getScreenString('shopping', 'featuredProducts.products.smartwatch.rating', '4.9 (5.2k reviews)')}</Text>
                </View>
                <Text style={styles.price}>{getScreenString('shopping', 'featuredProducts.products.smartwatch.price', '$299.99')}</Text>
              </View>
              <View style={styles.productActions}>
                <TouchableOpacity style={styles.wishlistButton}>
                  <Heart size={16} color="#EC4899" />
                </TouchableOpacity>
                <View style={styles.quantityControls}>
                  <TouchableOpacity style={styles.quantityButton}>
                    <Minus size={14} color="white" />
                  </TouchableOpacity>
                  <Text style={styles.quantity}>0</Text>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={handleAddToCart}
                  >
                    <Plus size={14} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Shopping Tips */}
          <View style={styles.tipsCard}>
            <View style={styles.tipsHeader}>
              <Text style={styles.tipsEmoji}>💡</Text>
              <Text style={styles.tipsTitle}>{getScreenString('shopping', 'shoppingTips.title', 'Smart Shopping Tips:')}</Text>
            </View>
            
            <View style={styles.tipsList}>
              <Text style={styles.tipItem}>• {getScreenString('shopping', 'shoppingTips.tips.comparePrices', 'Compare prices across stores')}</Text>
              <Text style={styles.tipItem}>• {getScreenString('shopping', 'shoppingTips.tips.checkCoupons', 'Check for coupon codes before checkout')}</Text>
              <Text style={styles.tipItem}>• {getScreenString('shopping', 'shoppingTips.tips.readReviews', 'Read reviews for better decisions')}</Text>
            </View>

            <View style={styles.tipsButtons}>
              <TouchableOpacity style={[styles.tipButton, styles.couponsButton]}>
                <Text style={styles.couponEmoji}>🎫</Text>
                <Text style={styles.tipButtonText}>{getScreenString('shopping', 'shoppingTips.buttons.coupons', 'Coupons')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.tipButton, styles.wishlistButton2]}>
                <Heart size={16} color="white" />
                <Text style={styles.tipButtonText}>
                  {getScreenString('shopping', 'shoppingTips.buttons.wishlist', 'Wishlist ({count})', { count: wishlistItems })}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F2937',
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
  },
  background: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#8B5CF6',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cartIcon: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  bulletPoints: {
    marginTop: 8,
  },
  bulletPoint: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  categoriesCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
  },
  categoriesHeader: {
    padding: 16,
  },
  categoriesIcon: {
    width: 20,
    alignItems: 'center',
  },
  categoriesEmoji: {
    fontSize: 16,
  },
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.8)',
  },
  categoryButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryText: {
    fontSize: 20,
    marginBottom: 2,
  },
  categoryLabel: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  productsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
  },
  productItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    color: '#6B7280',
    fontSize: 12,
    marginLeft: 4,
  },
  price: {
    color: '#374151',
    fontSize: 18,
    fontWeight: 'bold',
  },
  productActions: {
    alignItems: 'center',
    gap: 8,
  },
  wishlistButton: {
    padding: 8,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B5CF6',
    borderRadius: 20,
    paddingHorizontal: 4,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 12,
  },
  tipsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsEmoji: {
    fontSize: 16,
    marginRight: 8,
  },
  tipsTitle: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  tipsList: {
    marginBottom: 16,
  },
  tipItem: {
    color: '#374151',
    fontSize: 14,
    marginBottom: 4,
  },
  tipsButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tipButton: {
    flex: 0.48,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponsButton: {
    backgroundColor: '#F59E0B',
  },
  wishlistButton2: {
    backgroundColor: '#EC4899',
  },
  tipButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  couponEmoji: {
    fontSize: 14,
    marginRight: 2,
  },
});