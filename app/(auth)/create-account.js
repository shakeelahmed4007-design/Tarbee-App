import { useRef, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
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

function GoogleLogo({ size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <Path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <Path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <Path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </Svg>
  );
}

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
    if (!validate()) {
      warning();
      return;
    }
    signInParentStore({ name: name.trim() || 'Parent', email: email.trim() || `${provider}@tarbee.app` });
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
            <PressableScale
              onPress={() => mockSocial('google')}
              haptic
              accessibilityLabel="Sign in with Google"
              className="h-[52px] flex-row items-center justify-center rounded-full border border-ink-200 bg-white px-6"
            >
              <View className="mr-2.5">
                <GoogleLogo size={20} />
              </View>
              <Txt className="font-nunito-xbold text-body text-ink-900">Sign in with Google</Txt>
            </PressableScale>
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
