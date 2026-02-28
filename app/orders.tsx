import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function OrdersScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Orders Screen</Text>
        <Text style={styles.subtitle}>Your orders will appear here</Text>
        
        <View style={styles.orderCard}>
          <Text style={styles.orderText}>Order #001</Text>
          <Text style={styles.orderStatus}>Status: Processing</Text>
        </View>
        
        <View style={styles.orderCard}>
          <Text style={styles.orderText}>Order #002</Text>
          <Text style={styles.orderStatus}>Status: Shipped</Text>
        </View>
        
        <View style={styles.orderCard}>
          <Text style={styles.orderText}>Order #003</Text>
          <Text style={styles.orderStatus}>Status: Delivered</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  orderCard: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 10,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  orderStatus: {
    fontSize: 14,
    color: '#666',
  },
});