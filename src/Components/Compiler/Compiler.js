import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { Header, MainButton } from '../../CommonComponents';
import { useTheme } from '@react-navigation/native';
import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Colors, Constants } from '../../Utils';

const Compiler = props => {
  const theme = useTheme()?.colors;
  const { title, challenge } = props?.route?.params || {};
  return (
    <SafeAreaView
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: theme?.fgColor,
      }}
    >
      <Header navigationProp={props?.navigation} back={true} title={title} />
      <View
        style={{
          flex: 1,
          margin: 12,
          borderRadius: 12,
          overflow: 'hidden',
          backgroundColor: theme?.background,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingTop: 12,
            paddingBottom: 8,
            borderBottomWidth: 1,
            borderBottomColor: Colors?.LIGHTGREY,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              color: theme?.textColor,
            }}
          >
            Online code editor
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: Colors?.LIGHTGREY,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                color: theme?.lightTextColor || theme?.textColor,
              }}
            >
              Powered by Rextester
            </Text>
          </TouchableOpacity>
        </View>
        {challenge ? (
          <View
            style={{
              paddingHorizontal: 16,
              paddingTop: 12,
              paddingBottom: 8,
              backgroundColor: Colors?.VERYLIGHTGREY,
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: theme?.textColor,
                marginBottom: 4,
              }}
            >
              Daily Coding Challenge
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: theme?.textColor,
              }}
            >
              {challenge}
            </Text>
            <Text
              style={{
                fontSize: 11,
                color: theme?.lightTextColor || theme?.textColor,
                marginTop: 6,
              }}
            >
              Tip: Use the online editor below to write and run your solution.
            </Text>
          </View>
        ) : null}
        <WebView
          source={{ uri: 'https://rextester.com/' }}
          style={{ flex: 1, backgroundColor: theme?.background }}
          startInLoadingState={true}
          renderLoading={() => (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: theme?.background,
              }}
            >
              <ActivityIndicator size="large" color={theme?.primary} />
              <Text style={{ marginTop: 8, color: theme?.textColor }}>
                Loading online compiler…
              </Text>
              <Text
                style={{
                  marginTop: 4,
                  fontSize: 11,
                  color: theme?.lightTextColor || theme?.textColor,
                  paddingHorizontal: 16,
                  textAlign: 'center',
                }}
              >
                {Constants?.inputMessage}
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Compiler;
