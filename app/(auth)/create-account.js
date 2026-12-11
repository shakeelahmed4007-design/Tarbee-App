import { useRef, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  BackRow,
  Title,
  Txt,
  TextField,
  Button,
  FooterLinks,
  FadeUp,
  PressableScale,
} from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';
import { signUpParent, signInParent } from '../../src/services/authService';
import { success, warning } from '../../src/utils/haptics';
import colors from '../../src/theme/colors';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CreateAccount() {
  const router = useRouter();
  const signInParentStore = useAppStore((s) => s.signInParent);

  const [mode, setMode] = useState('signup'); // 'signup' | 'signin'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const emailRef = useRef(null);
  const passRef = useRef(null);
  const isSignup = mode === 'signup';

  const validate = () => {
    const e = {};
    if (isSignup && !name.trim()) e.name = 'Please tell us your first name.';
    if (!EMAIL_RE.test(email.trim())) e.email = 'Enter a valid email address.';
    if (password.length < 8) e.password = 'Use at least 8 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) {
      warning();
      return;
    }
    setLoading(true);
    try {
      const profile = isSignup ? await signUpParent({ name, email }) : await signInParent({ email });
      signInParentStore(profile);
      success();
      router.replace('/(parent)/home');
    } finally {
      setLoading(false);
    }
  };

  const mockSocial = (provider) => {
    signInParentStore({ name: 'Parent', email: `${provider}@tarbee.app` });
    success();
    router.replace('/(parent)/home');
  };

  const switchMode = () => {
    setMode(isSignup ? 'signin' : 'signup');
    setErrors({});
  };

  return (
    <Screen
      variant="auth"
      edges={['top', 'bottom']}
      keyboard
      subHeader={<BackRow step={isSignup ? 'Step 1 of 2' : 'Welcome back'} />}
    >
      <View className="px-5 pt-2">
        {isSignup ? (
          <View className="mb-5 h-1.5 flex-row">
            <View className="mr-2 flex-1 rounded-full bg-honey-400" />
            <View className="flex-1 rounded-full bg-teal-100" />
          </View>
        ) : null}

        <FadeUp index={0}>
          <Title before={isSignup ? 'Create your' : 'Welcome'} accent={isSignup ? 'account' : 'back'} />
        </FadeUp>

        <FadeUp index={1}>
          <View className="mt-6">
            {isSignup ? (
              <View className="mb-3">
                <TextField
                  icon="person-outline"
                  label="First name"
                  value={name}
                  onChangeText={setName}
                  error={errors.name}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                  blurOnSubmit={false}
                />
              </View>
            ) : null}
            <View className="mb-3">
              <TextField
                ref={emailRef}
                icon="mail-outline"
                label="Email address"
                value={email}
                onChangeText={setEmail}
                error={errors.email}
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() => passRef.current?.focus()}
                blurOnSubmit={false}
              />
            </View>
            <TextField
              ref={passRef}
              icon="lock-closed-outline"
              label="Password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              helper={isSignup ? 'Use at least 8 characters.' : undefined}
              secure
              returnKeyType="done"
              onSubmitEditing={submit}
            />
          </View>
        </FadeUp>

        <FadeUp index={2}>
          <View className="mt-6">
            <Button
              title={isSignup ? 'Continue' : 'Sign in'}
              icon="arrow-forward"
              loading={loading}
              onPress={submit}
            />
          </View>

          <View className="my-5 flex-row items-center">
            <View className="h-px flex-1 bg-ink-200" />
            <Txt className="mx-3 text-caption text-ink-500">or continue with</Txt>
            <View className="h-px flex-1 bg-ink-200" />
          </View>

          <View className="mb-3">
            <Button
              title="Sign in with Google"
              variant="outline"
              leftIcon="logo-google"
              onPress={() => mockSocial('google')}
            />
          </View>
          <Button title="Sign in with Apple" variant="dark" leftIcon="logo-apple" onPress={() => mockSocial('apple')} />

          <View className="mt-5 flex-row items-center justify-center">
            <Txt className="text-body text-ink-700">
              {isSignup ? 'Already have an account?' : 'New to Tarbee?'}
            </Txt>
            <PressableScale
              onPress={switchMode}
              haptic
              accessibilityLabel={isSignup ? 'Sign in' : 'Create account'}
              className="min-h-[44px] justify-center px-2"
            >
              <Txt className="font-nunito-xbold text-body text-teal-600">{isSignup ? 'Sign in' : 'Create account'}</Txt>
            </PressableScale>
          </View>
          <FooterLinks />
        </FadeUp>
      </View>
    </Screen>
  );
}
