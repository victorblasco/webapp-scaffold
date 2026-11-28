require 'rails_helper'

describe 'PATCH /api/locale', type: :request do
  let!(:user) { create(:user) }
  let(:headers) { { 'CONTENT-TYPE': 'application/json', 'X-Auth': user.api_key } }

  it 'updates the locale' do
    patch '/api/locale', params: { locale: 'es' }.to_json, headers: headers

    expect(response).to have_http_status(:ok)
    expect(user.reload.locale).to eq('es')
  end

  it 'rejects an unsupported locale' do
    patch '/api/locale', params: { locale: 'fr' }.to_json, headers: headers

    expect(response).to have_http_status(:unprocessable_content)
  end
end
