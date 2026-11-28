require 'rails_helper'

describe 'POST /api/auth/signup', type: :request do
  let(:params) do
    {
      name: name,
      email: email,
      password: password
    }
  end
  let(:name) { Faker::Name.name }
  let(:email) { Faker::Internet.email }
  let(:password) { Faker::Internet.password(min_length: 8) }

  let(:headers) { { 'CONTENT-TYPE': 'application/json' } }

  context 'when params are valid' do
    context 'when the User doesn\'t exist' do
      it 'returns 200' do
        post '/api/auth/signup', params: params.to_json, headers: headers

        expect(response).to have_http_status(:ok)
        expect(response).to render_template(:signup)
      end

      it 'creates a user' do
        expect { post '/api/auth/signup', params: params.to_json, headers: headers }.to change(User, :count).by(1)
      end

      it 'leaves the user unverified and returns no key' do
        post '/api/auth/signup', params: params.to_json, headers: headers

        expect(User.find_by(email: email)).not_to be_verified
        expect(response.parsed_body).not_to have_key('api_key')
      end

      context 'when signups are not verified (login is optional)', :no_signup_verification do
        it 'verifies the user and returns their key' do
          post '/api/auth/signup', params: params.to_json, headers: headers

          user = User.find_by(email: email)
          expect(user).to be_verified
          expect(response.parsed_body['api_key']).to eq(user.api_key)
        end
      end
    end

    context 'when the User exists' do
      let!(:user) { create(:user, email: email) }

      it 'returns 409' do
        post '/api/auth/signup', params: params.to_json, headers: headers

        expect(response).to have_http_status(:conflict)
      end
    end
  end

  context 'when params are invalid' do
    let(:name) { nil }

    it 'returns 400' do
      post '/api/auth/signup', params: params.to_json, headers: headers

      expect(response).to have_http_status(:bad_request)
    end
  end
end
