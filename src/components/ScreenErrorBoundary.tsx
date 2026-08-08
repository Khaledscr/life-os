import React, { Component, ErrorInfo, ReactNode } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { useTheme } from '../theme/ThemeContext';
import { ErrorHandler } from '../utils/errorHandler';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  children: ReactNode;
  screenName: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

function ErrorFallback({ error, screenName, onReset }: { error: Error | null; screenName: string; onReset: () => void }) {
  const { colors, spacing } = useTheme();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 }}>
      <Ionicons name="alert-circle" size={64} color={colors.error} style={{ marginBottom: 20 }} />
      <ThemedText variant="h2" style={{ marginBottom: 10, textAlign: 'center' }}>
        {screenName} Error
      </ThemedText>
      <ThemedText variant="body" color="textSecondary" style={{ marginBottom: 20, textAlign: 'center' }}>
        {error?.message || 'Something went wrong on this screen.'}
      </ThemedText>
      <ThemedText variant="caption" color="textSecondary" style={{ marginBottom: 30, textAlign: 'center' }}>
        Other parts of the app are still working.
      </ThemedText>
      <TouchableOpacity
        onPress={onReset}
        style={{
          backgroundColor: colors.primary,
          paddingHorizontal: 30,
          paddingVertical: 12,
          borderRadius: 10,
        }}
      >
        <ThemedText style={{ color: '#FFFFFF', fontWeight: '600' }}>Try Again</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

export class ScreenErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    ErrorHandler.handleError(error, 'user', `Screen: ${this.props.screenName}`);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          error={this.state.error}
          screenName={this.props.screenName}
          onReset={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}