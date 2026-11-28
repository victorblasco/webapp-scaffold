require 'rails_helper'

describe 'POST /api/auth/logout', type: :request do
  let!(:user) { create(:user) }

  it 'clears the token' do
    post '/api/auth/logout', headers: { 'X-Auth': user.api_key }

    expect(response).to have_http_status(:no_content)
    expect(user.reload.api_key).to be_nil
  end

  # A logged-out user has api_key = NULL; a request with no header must not
  # be authenticated as that user.
  context 'when a logged-out user exists' do
    before { user.update!(api_key: nil) }

    it 'returns 401 with no header' do
      post '/api/auth/logout'

      expect(response).to have_http_status(:unauthorized)
    end

    it 'returns 401 with a blank header' do
      post '/api/auth/logout', headers: { 'X-Auth': '' }

      expect(response).to have_http_status(:unauthorized)
    end
  end

  context 'when the user is not verified yet' do
    let!(:user) { create(:user, :unverified) }

    it 'returns 401 even with their key' do
      post '/api/auth/logout', headers: { 'X-Auth': user.api_key }

      expect(response).to have_http_status(:unauthorized)
      expect(user.reload.api_key).to be_present
    end
  end
end
