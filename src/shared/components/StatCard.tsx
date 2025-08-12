import React from 'react';
import { Text, View } from 'react-native';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color = '#f3770a',
}) => {
  return (
    <View className="bg-white rounded-2xl p-5 shadow-lg border border-cream-200">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-sm font-semibold text-warm-600">
          {title}
        </Text>
        {icon && (
          <View style={{ color }}>
            {icon}
          </View>
        )}
      </View>
      
      <Text className="text-3xl font-bold text-warm-900 mb-1">
        {value}
      </Text>
      
      {subtitle && (
        <Text className="text-sm text-warm-500 font-medium">
          {subtitle}
        </Text>
      )}
    </View>
  );
};
