require 'rails_helper'

describe 'POST /api/auth/login', type: :request do
  let!(:user) { create(:user, email: email, password: password) }
  let(:params) do
    {
      email: email,
      password: password
    }
  end
  let(:email) { Faker::Internet.email }
  let(:password) { Faker::Internet.password(min_length: 8) }

  let(:headers) { { 'CONTENT-TYPE': 'application/json' } }

  context 'when params are valid' do
    context 'when the User exists' do
      it 'returns 200' do
        post '/api/auth/login', params: params.to_json, headers: headers

        expect(response).to have_http_status(:ok)
        expect(response).to render_template(:login)
      end

      # Login does NOT rotate the key — Auth::UserAuthenticator keeps an
      # existing one on purpose, so signing in on a second device does not
      # sign you out of the first. This example asserted the opposite and had
      # been failing since that changed.
      it 'keeps the token a signed-in user already has' do
        expect do
          post '/api/auth/login', params: params.to_json, headers: headers
          user.reload
        end.not_to change(user, :api_key)
      end

      it 'issues a token to a user who has none' do
        user.update!(api_key: nil)

        expect do
          post '/api/auth/login', params: params.to_json, headers: headers
          user.reload
        end.to change(user, :api_key).from(nil)
      end
    end

    context 'when the User doesn\'t exists' do
      let(:other_email) { Faker::Internet.email }
      let(:other_password) { Faker::Internet.password(min_length: 8) }
      let(:params) do
        {
          email: other_email,
          password: other_password
        }
      end

      it 'returns 404' do
        post '/api/auth/login', params: params.to_json, headers: headers

        expect(response).to have_http_status(:not_found)
      end
    end
  end

  context 'with FAKE_AUTH', :fake_auth do
    it 'logs in with any password, however short' do
      post '/api/auth/login', params: { email: email, password: 'x' }.to_json, headers: headers

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body['id']).to eq(user.id)
    end
  end

  context 'without FAKE_AUTH' do
    it 'rejects a wrong password' do
      post '/api/auth/login', params: { email: email, password: 'wrong-password' }.to_json, headers: headers

      expect(response).to have_http_status(:not_found)
    end
  end
end
