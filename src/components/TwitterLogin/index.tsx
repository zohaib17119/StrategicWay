import React from 'react';
import Button from '../common/Button';

// Environment variables - NEVER hardcode these values
const TWITTER_CLIENT_ID = import.meta.env.VITE_TWITTER_CLIENT_ID;
const SOCIAL_BASE_URL = import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL || 'http://localhost:5001';

// Twitter OAuth 2.0 PKCE flow
const generateCodeChallenge = async () => {
  const codeVerifier = generateRandomString(128);
  const encoder = new TextEncoder();
  const data = encoder.encode(codeVerifier);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  const codeChallenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

  return { codeVerifier, codeChallenge };
};

const generateRandomString = (length) => {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  let text = '';
  for (let i = 0; i < length; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return text;
};

export function TwitterLoginButton({ onSuccess, onFailure, isConnected }) {
  async function openPopup() {
    try {
      // Generate PKCE challenge
      const { codeVerifier, codeChallenge } = await generateCodeChallenge();

      // Store code verifier for later use
      sessionStorage.setItem('twitter_code_verifier', codeVerifier);

      // Use your backend redirect URI
      const backendRedirectUri = `${SOCIAL_BASE_URL}/api/v1/social-auth/auth/twitter/callback`;

      // Twitter OAuth 2.0 authorization URL
      const authParams = new URLSearchParams({
        response_type: 'code',
        client_id: TWITTER_CLIENT_ID,
        redirect_uri: backendRedirectUri,
        scope: 'tweet.read users.read offline.access',
        state: generateRandomString(32), // CSRF protection
        code_challenge: codeChallenge,
        code_challenge_method: 'S256'
      });

      const AUTH_URL = `https://twitter.com/i/oauth2/authorize?${authParams.toString()}`;

      const width = 500;
      const height = 600;
      const left = screen.width / 2 - width / 2;
      const top = screen.height / 2 - height / 2;

      return window.open(
        AUTH_URL,
        'Twitter Login',
        `toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=no,width=${width},height=${height},top=${top},left=${left}`
      );
    } catch (error) {
      onFailure?.('Failed to generate authentication URL');
      return null;
    }
  }

  async function exchangeCodeForToken(code, codeVerifier, state) {
    try {
      const response = await fetch(`${SOCIAL_BASE_URL}/api/v1/social-auth/auth/twitter/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          codeVerifier,
          state
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Token exchange failed');
      }

      return data;
    } catch (error) {
      console.error('Token exchange error:', error);
      throw error;
    }
  }

  async function handleClick() {
    const popup = await openPopup();

    if (!popup) {
      onFailure?.('Failed to open popup');
      return;
    }

    const interval = setInterval(async () => {
      try {
        const url = popup?.location?.href;

        if (!popup || popup.closed) {
          clearInterval(interval);
          onFailure?.('Popup closed');
          return;
        }

        // Check if redirected back to your frontend with access token
        if (url && (url.includes('code=') || url.includes('localhost:5173'))) {
          const urlParams = new URL(url);
          const accessToken = urlParams.searchParams.get('code');
          const platform = urlParams.searchParams.get('platform');
          const error = urlParams.searchParams.get('error');

          popup?.close();
          clearInterval(interval);

          if (error) {
            onFailure?.(`Twitter OAuth error: ${error}`);
            return;
          }

          if (accessToken && platform === 'twitter') {
            // Token exchange already happened on backend
            onSuccess?.({ 
              access_token: accessToken,
              platform: 'twitter'
            });
          } else if (accessToken) {
            // Fallback: if we get an authorization code, exchange it
            try {
              const codeVerifier = sessionStorage.getItem('twitter_code_verifier');
              sessionStorage.removeItem('twitter_code_verifier');

              const tokenData = await exchangeCodeForToken(accessToken, codeVerifier, null);
              onSuccess?.(tokenData);
            } catch (error) {
              onFailure?.(`Token exchange failed: ${error.message}`);
            }
          } else {
            onFailure?.('No access token returned');
          }
        }
      } catch (error) {
        // Ignore CORS errors until redirect happens
      }
    }, 500);
  }

  return (
    <>
        {/* <button 
        onClick={handleClick} 
        style={{ 
            background: '#1DA1F2', 
            color: 'white', 
            padding: '10px 20px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
        }}
        >
        {isConnected ? 'Connected to X (Twitter)' : 'Connect with X (Twitter)'}
        </button> */}
        <Button
            label={isConnected ? 'Connected to X (Twitter)' : 'Connect with X (Twitter)'}
            size="large"
            onClick={handleClick}
        />
    </>
  );
}