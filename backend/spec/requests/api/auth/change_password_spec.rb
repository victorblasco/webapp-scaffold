require 'rails_helper'

describe 'PUT /api/auth/password', type: :request do
  let(:password) { 'old-password' }
  let!(:user) { create(:user, password: password) }
  let(:headers) { { 'CONTENT-TYPE': 'application/json', 'X-Auth': user.api_key } }
  let(:params) do
    {
      current_password: password,
      new_password: 'new-password',
      new_password_confirmation: 'new-password'
    }
  end

  it 'changes the password' do
    put '/api/auth/password', params: params.to_json, headers: headers

    expect(response).to have_http_status(:ok)
    expect(user.reload.authenticate('new-password')).to be_truthy
  end

  it 'returns 422 when the current password is wrong' do
    put '/api/auth/password', params: params.merge(current_password: 'nope').to_json, headers: headers

    expect(response).to have_http_status(:unprocessable_content)
    expect(user.reload.authenticate(password)).to be_truthy
  end

  it 'returns 400 when the confirmation does not match' do
    put '/api/auth/password', params: params.merge(new_password_confirmation: 'other').to_json, headers: headers

    expect(response).to have_http_status(:bad_request)
  end

  it 'returns 401 without a token' do
    put '/api/auth/password', params: params.to_json, headers: { 'CONTENT-TYPE': 'application/json' }

    expect(response).to have_http_status(:unauthorized)
  end
end
