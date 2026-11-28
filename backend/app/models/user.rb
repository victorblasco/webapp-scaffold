class User < ApplicationRecord
  VALID_LOCALES = %w[en es].freeze

  has_secure_password
  has_secure_token :api_key, length: 36

  attribute :email, :string
  attribute :name, :string
  attribute :api_key, :string
  attribute :is_admin, :boolean, default: false

  scope :ordered, -> { order(created_at: :desc) }

  def admin?
    !!is_admin
  end

  def verified?
    verified_at.present?
  end
end
