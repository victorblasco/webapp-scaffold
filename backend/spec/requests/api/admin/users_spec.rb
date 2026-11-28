require 'rails_helper'

describe 'Admin users', type: :request do
  let(:admin) { create(:user, is_admin: true) }
  let(:regular) { create(:user) }
  let!(:pending) { create(:user, :unverified) }

  describe 'GET /api/admin/users' do
    it 'lists users for admins' do
      get '/api/admin/users', headers: { 'X-Auth': admin.api_key }

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body.map { |u| u['id'] }).to include(pending.id, admin.id)
    end

    it 'returns 403 for non-admins' do
      get '/api/admin/users', headers: { 'X-Auth': regular.api_key }

      expect(response).to have_http_status(:forbidden)
    end
  end

  describe 'POST /api/admin/users/:id/verify' do
    it 'verifies the user' do
      post "/api/admin/users/#{pending.id}/verify", headers: { 'X-Auth': admin.api_key }

      expect(response).to have_http_status(:ok)
      expect(pending.reload.verified_at).to be_present
    end

    it 'returns 422 when already verified' do
      post "/api/admin/users/#{regular.id}/verify", headers: { 'X-Auth': admin.api_key }

      expect(response).to have_http_status(:unprocessable_content)
    end

    it 'returns 403 for non-admins' do
      post "/api/admin/users/#{pending.id}/verify", headers: { 'X-Auth': regular.api_key }

      expect(response).to have_http_status(:forbidden)
    end
  end
end
