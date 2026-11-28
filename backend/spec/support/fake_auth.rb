# Turns FAKE_AUTH on for one example: `it '...', :fake_auth do`
RSpec.configure do |config|
  config.around(:each, :fake_auth) do |example|
    Rails.configuration.x.fake_auth = true
    example.run
  ensure
    Rails.configuration.x.fake_auth = false
  end
end
