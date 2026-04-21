module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // O plugin do reanimated DEVE ser o último da lista
    'react-native-reanimated/plugin',
  ],
};